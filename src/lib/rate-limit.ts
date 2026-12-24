type RateLimitOptions = {
  limit: number;
  windowMs: number;
  maxKeys: number;
};

export function createRateLimiter({ limit, windowMs, maxKeys }: RateLimitOptions) {
  const hits = new Map<string, number[]>();

  const recent = (key: string, now: number) => (hits.get(key) ?? []).filter((time) => now - time < windowMs);

  const makeRoom = (now: number) => {
    for (const key of hits.keys()) {
      if (recent(key, now).length === 0) hits.delete(key);
    }
    return hits.size < maxKeys;
  };

  return function take(key: string, now = Date.now()) {
    const times = recent(key, now);
    if (times.length >= limit) return false;
    if (!hits.has(key) && hits.size >= maxKeys && !makeRoom(now)) return false;
    hits.set(key, [...times, now]);
    return true;
  };
}
