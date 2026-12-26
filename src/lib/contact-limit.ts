import { createRateLimiter } from "@/lib/rate-limit";

const MINUTE = 60_000;

export const VISITOR_LIMIT = 3;
export const VISITOR_WINDOW_MS = 10 * MINUTE;
export const DAILY_LIMIT = 30;
export const DAILY_WINDOW_MS = 24 * 60 * MINUTE;

export function createContactLimiter() {
  const takeVisitor = createRateLimiter({ limit: VISITOR_LIMIT, windowMs: VISITOR_WINDOW_MS, maxKeys: 5000 });
  const takeDaily = createRateLimiter({ limit: DAILY_LIMIT, windowMs: DAILY_WINDOW_MS, maxKeys: 1 });

  return (visitor: string, now = Date.now()) => takeVisitor(visitor, now) && takeDaily("all", now);
}

export const allowContact = createContactLimiter();
