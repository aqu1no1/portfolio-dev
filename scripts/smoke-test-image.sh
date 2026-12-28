#!/bin/sh
set -eu

image="${1:?usage: smoke-test-image.sh IMAGE}"
engine="${CONTAINER_ENGINE:-podman}"
port="${SMOKE_PORT:-3900}"
name="portfolio-smoke-$$"
url="http://127.0.0.1:$port"

cleanup() {
  "$engine" rm -f "$name" >/dev/null 2>&1 || true
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

fail() {
  echo "smoke test failed: $1" >&2
  "$engine" logs "$name" >&2 || true
  exit 1
}

expect_status() {
  status=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "$url$1" || true)
  [ "$status" = "$2" ] || fail "$1 returned $status, expected $2"
  echo "ok: $1 -> $status"
}

"$engine" run -d --name "$name" -p "127.0.0.1:$port:3000" "$image" >/dev/null

attempt=0
until curl -fs -o /dev/null --max-time 3 "$url/"; do
  attempt=$((attempt + 1))
  [ "$attempt" -lt 30 ] || fail "the server did not become ready"
  sleep 1
done

expect_status / 200
expect_status /setup 200
expect_status /smoke-test-missing-page 404

asset=$(curl -fs --max-time 10 "$url/" | grep -o '/_next/static/[^"\\]*\.css' | head -n 1 || true)
[ -n "$asset" ] || fail "no stylesheet found in the home page"
expect_status "$asset" 200

response_headers=$(curl -fsI --max-time 10 "$url/")
for header in content-security-policy strict-transport-security x-content-type-options \
  x-frame-options referrer-policy permissions-policy; do
  printf '%s\n' "$response_headers" | grep -qi "^$header:" || fail "missing header $header"
  echo "ok: header $header"
done

[ "$("$engine" exec "$name" id -u)" != 0 ] || fail "the container runs as root"
echo "smoke test passed"
