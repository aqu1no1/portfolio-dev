import { PHASE_PRODUCTION_BUILD } from "next/constants";

export const REVALIDATE_SECONDS = 21600;
export const BUILD_ATTEMPTS = 3;
export const RETRY_DELAY_MS = 2000;

function describe(error: unknown) {
  return error instanceof Error && error.cause ? `${error} (${error.cause})` : String(error);
}

export async function withSample<T>(load: () => Promise<T>, sample: T): Promise<T> {
  const isBuild = process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD;

  for (let attempt = 1; ; attempt++) {
    try {
      return await load();
    } catch (error) {
      if (isBuild && attempt < BUILD_ATTEMPTS) {
        await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
        continue;
      }
      if (isBuild || process.env.NODE_ENV === "development") {
        console.warn(describe(error), "→ using sample data");
        return sample;
      }
      throw error;
    }
  }
}
