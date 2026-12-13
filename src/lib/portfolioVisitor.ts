import { supabase } from "./supabase";

export interface PortfolioVisitorCount {
  currentCount: number;
  lastVisitorDate: string | null;
}

export const PORTFOLIO_VISITOR_RECORDED_EVENT = "portfolio-visitor-recorded";
export const PORTFOLIO_VISITOR_ERROR_EVENT = "portfolio-visitor-error";

const SESSION_STORAGE_KEY = "portfolio-visitor-recorded";
const SESSION_SOURCE_KEY = "portfolio-visitor-source";
const SESSION_COUNT_KEY = "portfolio-visitor-count";

let recordedDuringThisDocument = false;
let recordInFlight: Promise<PortfolioVisitorCount> | null = null;

export type PortfolioVisitSource = "floating_cta" | "resume_download";

export function getCachedPortfolioVisitorCount(): number | null {
  try {
    const cachedCount = window.sessionStorage.getItem(SESSION_COUNT_KEY);
    if (cachedCount === null) return null;

    const count = Number(cachedCount);
    return Number.isSafeInteger(count) && count >= 0 ? count : null;
  } catch (error) {
    console.warn("[PortfolioVisitor] Could not read the cached visitor count.", error);
    return null;
  }
}

export function cachePortfolioVisitorCount(count: PortfolioVisitorCount): void {
  try {
    window.sessionStorage.setItem(SESSION_COUNT_KEY, String(count.currentCount));
  } catch (error) {
    console.warn("[PortfolioVisitor] Could not cache the visitor count.", error);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parsePortfolioVisitorCount(value: unknown): PortfolioVisitorCount {
  if (!isRecord(value)) {
    throw new Error("The portfolio visitor response was not an object.");
  }

  const currentCount = value.current_count;
  const lastVisitorDate = value.last_visitor_date;

  if (
    typeof currentCount !== "number"
    || !Number.isSafeInteger(currentCount)
    || currentCount < 0
  ) {
    throw new Error("The portfolio visitor count was invalid.");
  }

  if (
    lastVisitorDate !== null
    && (typeof lastVisitorDate !== "string" || Number.isNaN(Date.parse(lastVisitorDate)))
  ) {
    throw new Error("The last portfolio visitor date was invalid.");
  }

  return {
    currentCount,
    lastVisitorDate,
  };
}

export async function fetchPortfolioVisitorCount(
  signal?: AbortSignal,
): Promise<PortfolioVisitorCount> {
  const request = supabase.rpc(
    "get_portfolio_visitor_count",
    undefined,
    { get: true },
  );
  const { data, error } = await (
    signal ? request.abortSignal(signal) : request
  );

  if (error) {
    if (signal?.aborted) {
      throw new DOMException("Aborted", "AbortError");
    }

    const fallbackUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
    const fallbackKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (fallbackUrl && fallbackKey) {
      try {
        const fallbackResponse = await fetch(
          `${fallbackUrl}/rest/v1/rpc/get_portfolio_visitor_count`,
          {
            method: "GET",
            headers: {
              apikey: fallbackKey,
              Authorization: `Bearer ${fallbackKey}`,
            },
            signal,
          },
        );

        if (!fallbackResponse.ok) {
          throw new Error(
            `HTTP ${fallbackResponse.status}: ${fallbackResponse.statusText}`,
          );
        }

        const fallbackData = await fallbackResponse.json();
        const count = parsePortfolioVisitorCount(fallbackData);
        cachePortfolioVisitorCount(count);
        return count;
      } catch (fallbackError) {
        if (
          signal?.aborted
          || (fallbackError instanceof DOMException
            && fallbackError.name === "AbortError")
        ) {
          throw new DOMException("Aborted", "AbortError");
        }
      }
    }

    throw new Error(`Unable to load the portfolio visitor count: ${error.message}`);
  }

  return parsePortfolioVisitorCount(data);
}

export async function recordPortfolioVisit(): Promise<PortfolioVisitorCount> {
  const { data, error } = await supabase.rpc(
    "increment_portfolio_visitor_count",
  );

  if (error) {
    const fallbackUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
    const fallbackKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (fallbackUrl && fallbackKey) {
      try {
        const fallbackResponse = await fetch(
          `${fallbackUrl}/rest/v1/rpc/increment_portfolio_visitor_count`,
          {
            method: "POST",
            headers: {
              apikey: fallbackKey,
              Authorization: `Bearer ${fallbackKey}`,
              "Content-Type": "application/json",
            },
            body: "{}",
          },
        );

        if (!fallbackResponse.ok) {
          throw new Error(
            `HTTP ${fallbackResponse.status}: ${fallbackResponse.statusText}`,
          );
        }

        const fallbackData = await fallbackResponse.json();
        const count = parsePortfolioVisitorCount(fallbackData);
        cachePortfolioVisitorCount(count);
        return count;
      } catch (fallbackError) {
        console.error(
          "[PortfolioVisitor] Direct increment fallback failed.",
          fallbackError,
        );
      }
    }

    throw new Error(`Unable to record the portfolio visit: ${error.message}`);
  }

  const count = parsePortfolioVisitorCount(data);
  cachePortfolioVisitorCount(count);
  return count;
}

export function hasRecordedPortfolioVisit(): boolean {
  if (recordedDuringThisDocument) return true;

  try {
    return window.sessionStorage.getItem(SESSION_STORAGE_KEY) === "true";
  } catch (error) {
    console.warn("[PortfolioVisitor] Session storage is unavailable.", error);
    return false;
  }
}

export function getPortfolioVisitSource(): PortfolioVisitSource | null {
  try {
    const source = window.sessionStorage.getItem(SESSION_SOURCE_KEY);
    return source === "floating_cta" || source === "resume_download"
      ? source
      : null;
  } catch (error) {
    console.warn("[PortfolioVisitor] Could not read the session visit source.", error);
    return null;
  }
}

export interface PortfolioVisitRecordResult {
  count: PortfolioVisitorCount;
  recorded: boolean;
}

export async function recordPortfolioVisitOnce(
  source: PortfolioVisitSource = "floating_cta",
): Promise<PortfolioVisitRecordResult | null> {
  if (hasRecordedPortfolioVisit()) return null;

  if (recordInFlight) {
    const count = await recordInFlight;
    if (source === "resume_download") {
      try {
        window.sessionStorage.setItem(SESSION_SOURCE_KEY, source);
      } catch (error) {
        console.warn("[PortfolioVisitor] Could not update the session visit source.", error);
      }

      window.dispatchEvent(
        new CustomEvent(PORTFOLIO_VISITOR_RECORDED_EVENT, {
          detail: { currentCount: count.currentCount, source },
        }),
      );
    }
    return { count, recorded: false };
  }

  recordInFlight = recordPortfolioVisit()
    .then((count) => {
      recordedDuringThisDocument = true;

      try {
        window.sessionStorage.setItem(SESSION_STORAGE_KEY, "true");
        window.sessionStorage.setItem(SESSION_SOURCE_KEY, source);
      } catch (error) {
        console.warn("[PortfolioVisitor] Could not persist the session marker.", error);
      }

      window.dispatchEvent(
        new CustomEvent(PORTFOLIO_VISITOR_RECORDED_EVENT, {
          detail: { currentCount: count.currentCount, source },
        }),
      );

      return count;
    })
    .catch((error: unknown) => {
      window.dispatchEvent(
        new CustomEvent(PORTFOLIO_VISITOR_ERROR_EVENT, {
          detail: {
            message: "Your visit could not be recorded. Please try again.",
          },
        }),
      );
      throw error;
    })
    .finally(() => {
      recordInFlight = null;
    });

  const count = await recordInFlight;
  return { count, recorded: true };
}
