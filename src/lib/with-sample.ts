import { PHASE_PRODUCTION_BUILD } from "next/constants";

export const REVALIDATE_SECONDS = 21600;

export async function withSample<T>(load: () => Promise<T>, sample: T): Promise<T> {
  try {
    return await load();
  } catch (error) {
    if (process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD || process.env.NODE_ENV === "development") {
      console.warn(String(error), "→ using sample data");
      return sample;
    }
    throw error;
  }
}
