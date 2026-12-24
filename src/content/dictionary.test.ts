import { describe, expect, it } from "vitest";
import { dictionary } from "./dictionary";

describe("dictionary", () => {
  it("has the same keys in English and Portuguese", () => {
    expect(Object.keys(dictionary.pt).sort()).toEqual(Object.keys(dictionary.en).sort());
  });

  it("has no empty strings", () => {
    for (const lang of Object.values(dictionary)) {
      for (const [key, value] of Object.entries(lang)) expect(value, key).not.toBe("");
    }
  });
});
