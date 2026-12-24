import { describe, expect, it } from "vitest";
import { createContactLimiter, DAILY_LIMIT, DAILY_WINDOW_MS, VISITOR_LIMIT, VISITOR_WINDOW_MS } from "./contact-limit";

describe("createContactLimiter", () => {
  it("limits one visitor without affecting another", () => {
    const allow = createContactLimiter();
    for (let i = 0; i < VISITOR_LIMIT; i++) expect(allow("a", 0)).toBe(true);
    expect(allow("a", 1)).toBe(false);
    expect(allow("b", 1)).toBe(true);
    expect(allow("a", VISITOR_WINDOW_MS)).toBe(true);
  });

  it("caps the total per day across visitors", () => {
    const allow = createContactLimiter();
    for (let i = 0; i < DAILY_LIMIT; i++) expect(allow(`visitor-${i}`, 0)).toBe(true);
    expect(allow("one-more", 1)).toBe(false);
    expect(allow("next-day", DAILY_WINDOW_MS)).toBe(true);
  });

  it("does not spend the daily cap on a blocked visitor", () => {
    const allow = createContactLimiter();
    for (let i = 0; i < DAILY_LIMIT * 2; i++) allow("a", 0);
    expect(allow("b", 0)).toBe(true);
  });
});
