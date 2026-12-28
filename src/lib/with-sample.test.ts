import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BUILD_ATTEMPTS, withSample } from "./with-sample";

const failure = new TypeError("fetch failed", { cause: new Error("getaddrinfo EAI_AGAIN") });

beforeEach(() => {
  vi.useFakeTimers();
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

describe("withSample", () => {
  it("retries during the build and returns the real data", async () => {
    vi.stubEnv("NEXT_PHASE", PHASE_PRODUCTION_BUILD);
    const load = vi.fn().mockRejectedValueOnce(failure).mockResolvedValue("real");
    const result = withSample(load, "sample");
    await vi.runAllTimersAsync();
    expect(await result).toBe("real");
    expect(load).toHaveBeenCalledTimes(2);
  });

  it("uses the sample after the last build attempt and logs the cause", async () => {
    vi.stubEnv("NEXT_PHASE", PHASE_PRODUCTION_BUILD);
    const load = vi.fn().mockRejectedValue(failure);
    const result = withSample(load, "sample");
    await vi.runAllTimersAsync();
    expect(await result).toBe("sample");
    expect(load).toHaveBeenCalledTimes(BUILD_ATTEMPTS);
    expect(console.warn).toHaveBeenCalledWith(expect.stringContaining("EAI_AGAIN"), expect.any(String));
  });

  it("throws at runtime without retrying, so the last good page stays", async () => {
    const load = vi.fn().mockRejectedValue(failure);
    await expect(withSample(load, "sample")).rejects.toThrow("fetch failed");
    expect(load).toHaveBeenCalledTimes(1);
  });
});
