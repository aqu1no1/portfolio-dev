#!/bin/sh
set -eu

registry_image="${1:?usage: deploy-podman.sh IMAGE DIGEST PORT RUNTIME_ENV AUTH_FILE}"
digest="${2:?missing digest}"
port="${3:?missing port}"
runtime_env="${4:?missing runtime env file}"
auth_file="${5:?missing registry auth file}"

case "$port" in
  *[!0-9]*) echo 'invalid port' >&2; exit 64 ;;
esac
[ -r "$runtime_env" ] || { echo 'runtime env file is not readable' >&2; exit 66; }

repository=localhost/portfolio-dev
active=portfolio-dev
candidate="$active-candidate"
previous="$active-previous"
image="$repository:${registry_image##*:}"

export XDG_RUNTIME_DIR="${XDG_RUNTIME_DIR:-/run/user/$(id -u)}"
if [ "${DEPLOY_LOCK_HELD:-0}" != 1 ]; then
  exec flock --exclusive --wait 30 --close "$XDG_RUNTIME_DIR/$active.lock" \
    env DEPLOY_LOCK_HELD=1 sh "$0" "$@"
fi

pull() {
  timeout 600 podman pull --quiet --authfile "$auth_file" "$registry_image" >/dev/null
  podman image inspect --format '{{range .RepoDigests}}{{println .}}{{end}}' "$registry_image" |
    grep -qF "@$digest" || { echo 'image digest does not match' >&2; return 1; }
  podman tag "$registry_image" "$image"
  podman untag "$registry_image" "$registry_image"
}

start() {
  name=$1
  shift
  timeout 45 podman run -d --name "$name" --stop-timeout 20 \
    --env-file "$runtime_env" "$@" "$image" >/dev/null
}

ready() {
  attempts=0
  while [ "$attempts" -lt 30 ]; do
    if timeout 5 podman exec "$1" node -e \
      "fetch('http://127.0.0.1:3000/').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"; then
      return 0
    fi
    [ "$(podman inspect --format '{{.State.Running}}' "$1")" = true ] || break
    attempts=$((attempts + 1))
    sleep 1
  done
  echo "$1 did not become ready" >&2
  podman logs "$1" >&2 || true
  return 1
}

remove() {
  timeout 45 podman rm -f --ignore "$1" >/dev/null
}

restore_previous() {
  remove "$active"
  timeout 15 podman rename "$previous" "$active"
  timeout 30 podman start "$active" >/dev/null
}

swapping=0
on_exit() {
  status=$?
  trap - EXIT
  set +e
  remove "$candidate"
  if [ "$swapping" = 1 ]; then
    if podman container exists "$previous"; then
      echo 'deploy failed, restoring the previous version' >&2
      restore_previous
      ready "$active" && echo 'previous version restored' >&2
    elif [ "$had_active" = 1 ]; then
      podman start "$active" >/dev/null
    else
      remove "$active"
    fi
  fi
  exit "$status"
}
trap on_exit EXIT
trap 'exit 129' HUP
trap 'exit 130' INT
trap 'exit 143' TERM

if podman container exists "$previous"; then
  if podman container exists "$active"; then
    remove "$previous"
  else
    restore_previous
  fi
fi

pull
remove "$candidate"
start "$candidate"
ready "$candidate"
remove "$candidate"

had_active=0
old_image=''
if podman container exists "$active"; then
  had_active=1
  old_image=$(podman container inspect --format '{{.Image}}' "$active")
fi

swapping=1
if [ "$had_active" = 1 ]; then
  timeout 40 podman stop -t 20 "$active" >/dev/null
  timeout 15 podman rename "$active" "$previous"
fi
start "$active" --restart always -p "127.0.0.1:$port:3000"
ready "$active"
swapping=0

remove "$previous"
podman tag "$image" "$repository:active"
[ -z "$old_image" ] || podman tag "$old_image" "$repository:previous"

podman image ls --format '{{.Repository}}:{{.Tag}}' | while IFS= read -r reference; do
  case "$reference" in
    "$repository:active"|"$repository:previous") ;;
    "$repository":*) podman untag "$reference" "$reference" || true ;;
  esac
done
source_label=$(podman image inspect --format '{{ index .Labels "org.opencontainers.image.source" }}' "$repository:active")
[ -z "$source_label" ] ||
  podman image prune --force --filter "label=org.opencontainers.image.source=$source_label" >/dev/null || true

echo "deployed $image"
