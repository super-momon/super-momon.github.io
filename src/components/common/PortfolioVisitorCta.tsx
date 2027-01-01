"use client";

import { trackEvent } from "@/lib/analytics";
import {
  cachePortfolioVisitorCount,
  fetchPortfolioVisitorCount,
  getCachedPortfolioVisitorCount,
  getPortfolioVisitSource,
  hasRecordedPortfolioVisit,
  PORTFOLIO_VISITOR_ERROR_EVENT,
  PORTFOLIO_VISITOR_RECORDED_EVENT,
  PortfolioVisitSource,
  recordPortfolioVisitOnce,
} from "@/lib/portfolioVisitor";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faHandPointer,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef, useState } from "react";

const visitorCountFormatter = new Intl.NumberFormat("en-US");

export default function PortfolioVisitorCta() {
  const [currentCount, setCurrentCount] = useState<number | null>(null);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [hasDismissedPrompt, setHasDismissedPrompt] = useState(false);
  const [recordedSource, setRecordedSource] = useState<PortfolioVisitSource | null>(() => (
    typeof window !== "undefined" && hasRecordedPortfolioVisit()
      ? getPortfolioVisitSource()
      : null
  ));
  const requestInFlightRef = useRef(false);
  const visitRecordedRef = useRef(false);
  const recordedCountRef = useRef<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const sessionAlreadyRecorded = hasRecordedPortfolioVisit();
    visitRecordedRef.current = sessionAlreadyRecorded;

    const handleVisitRecorded = (event: Event) => {
      const detail = (event as CustomEvent<{
        currentCount?: number;
        source?: PortfolioVisitSource;
      }>).detail;
      visitRecordedRef.current = true;
      setHasRecorded(true);
      setHasDismissedPrompt(true);
      setRecordedSource(detail?.source || null);
      setErrorMessage(null);

      if (
        typeof detail?.currentCount === "number"
        && Number.isSafeInteger(detail.currentCount)
        && detail.currentCount >= 0
      ) {
        recordedCountRef.current = detail.currentCount;
        setCurrentCount(detail.currentCount);
        cachePortfolioVisitorCount({
          currentCount: detail.currentCount,
          lastVisitorDate: null,
        });
      }
    };

    const handleVisitError = (event: Event) => {
      const detail = (event as CustomEvent<{ message?: string }>).detail;
      setErrorMessage(
        detail?.message || "Your visit could not be recorded. Please try again.",
      );
    };

    window.addEventListener(PORTFOLIO_VISITOR_RECORDED_EVENT, handleVisitRecorded);
    window.addEventListener(PORTFOLIO_VISITOR_ERROR_EVENT, handleVisitError);

    const loadVisitorCount = async () => {
      try {
        return await fetchPortfolioVisitorCount(controller.signal);
      } catch (error) {
        if (
          controller.signal.aborted
          || (error instanceof DOMException && error.name === "AbortError")
        ) {
          throw error;
        }

        await new Promise((resolve) => window.setTimeout(resolve, 400));
        return fetchPortfolioVisitorCount(controller.signal);
      }
    };

    loadVisitorCount()
      .then(({ currentCount: count }) => {
        if (recordedCountRef.current === null) {
          setCurrentCount(count);
          setErrorMessage(null);
          cachePortfolioVisitorCount({
            currentCount: count,
            lastVisitorDate: null,
          });
        }
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        console.error("[PortfolioVisitorCta] Could not load the visitor count.", error);
        const fallbackCount = getCachedPortfolioVisitorCount();
        if (fallbackCount !== null) {
          setCurrentCount(fallbackCount);
        }
        setErrorMessage(
          fallbackCount !== null
            ? "The latest visitor count could not be refreshed. Showing the last saved count."
            : sessionAlreadyRecorded
              ? "Visitor count unavailable. Your visit is already recorded for this session."
              : "Visitor count unavailable. You can still try to mark your visit.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setHasRecorded(visitRecordedRef.current);
          setIsLoading(false);
        }
      });

    return () => {
      controller.abort();
      window.removeEventListener(PORTFOLIO_VISITOR_RECORDED_EVENT, handleVisitRecorded);
      window.removeEventListener(PORTFOLIO_VISITOR_ERROR_EVENT, handleVisitError);
    };
  }, []);

  const handleVisit = async () => {
    if (
      isLoading
      || hasRecorded
      || requestInFlightRef.current
    ) {
      return;
    }

    requestInFlightRef.current = true;
    setHasDismissedPrompt(true);
    setIsSaving(true);
    setErrorMessage(null);

    try {
      const result = await recordPortfolioVisitOnce("floating_cta");
      if (result?.recorded) {
        trackEvent("portfolio_visit_recorded", {
          visitor_count: result.count.currentCount,
          source: "floating_cta",
        });
      }
    } catch (error) {
      console.error("[PortfolioVisitorCta] Could not record the visit.", error);
      setErrorMessage("Your visit could not be recorded. Please try again.");
    } finally {
      requestInFlightRef.current = false;
      setIsSaving(false);
    }
  };

  const countLabel = currentCount === null
    ? "Count unavailable"
    : `${visitorCountFormatter.format(currentCount)} ${currentCount === 1 ? "visit" : "visits"}`;
  const showVisitorPrompt = !isLoading
    && !isSaving
    && !hasRecorded
    && !hasDismissedPrompt;
  const showResumeDownloadPrompt = !isLoading
    && !isSaving
    && hasRecorded
    && recordedSource === "resume_download";
  const describedBy = [
    errorMessage ? "portfolio-visitor-error" : null,
    showVisitorPrompt ? "portfolio-visitor-prompt" : null,
    showResumeDownloadPrompt ? "portfolio-visitor-resume-prompt" : null,
  ].filter(Boolean).join(" ") || undefined;
  const statusText = errorMessage
    ? `${errorMessage} ${countLabel}.`
    : isLoading
      ? "Loading the portfolio visitor count."
      : isSaving
        ? "Recording your portfolio visit."
        : showResumeDownloadPrompt
          ? `You've downloaded my resume. I'll count you as a visitor. ${countLabel}.`
          : hasRecorded
            ? `Your visit is recorded. ${countLabel}.`
            : `${countLabel}. Select I was here to record your visit.`;

  return (
    <div className="pointer-events-none fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-2 sm:right-6 sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))]">
      {showVisitorPrompt && (
        <div
          id="portfolio-visitor-prompt"
          className="relative hidden max-w-52 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-xs leading-relaxed text-[var(--color-foreground)] shadow-lg shadow-black/15 sm:block sm:max-w-72 sm:px-4 sm:py-3 sm:text-sm"
        >
          Thanks for stopping by. Let me know you visited by tapping <strong>I was here</strong>.
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 right-8 h-3 w-3 rotate-45 border-b border-r border-[var(--color-border)] bg-[var(--color-surface)]"
          />
        </div>
      )}

      {showResumeDownloadPrompt && (
        <div
          id="portfolio-visitor-resume-prompt"
          className="relative hidden max-w-52 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-xs leading-relaxed text-[var(--color-foreground)] shadow-lg shadow-black/15 sm:block sm:max-w-72 sm:px-4 sm:py-3 sm:text-sm"
        >
          You&apos;ve downloaded my resume. I&apos;ll count you as a visitor.
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 right-8 h-3 w-3 rotate-45 border-b border-r border-[var(--color-border)] bg-[var(--color-surface)]"
          />
        </div>
      )}

      {errorMessage && (
        <div
          id="portfolio-visitor-error"
          role="alert"
          className="design-elevated-control pointer-events-auto max-w-72 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/95 px-3.5 py-2.5 text-sm leading-relaxed text-[var(--color-foreground)] shadow-lg shadow-black/15 backdrop-blur-xl"
        >
          {errorMessage}
        </div>
      )}

      <button
        type="button"
        onClick={handleVisit}
        disabled={isLoading || isSaving || hasRecorded}
        aria-busy={isLoading || isSaving}
        aria-describedby={describedBy}
        aria-label={hasRecorded
          ? `Your visit is recorded. ${countLabel}.`
          : `Mark my visit. ${countLabel}.`}
        className={`pointer-events-auto inline-flex min-h-12 max-w-full items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-semibold shadow-lg shadow-black/15 transition-[background-color,border-color,color,box-shadow,transform] duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
          hasRecorded
            ? "cursor-default border-[var(--color-border)] bg-[var(--color-surface)]/95 text-[var(--color-foreground)] backdrop-blur-xl"
            : "liquid-glass-action cursor-pointer border-transparent bg-accent text-[var(--color-accent-contrast)] hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-xl disabled:translate-y-0 disabled:cursor-wait disabled:opacity-70"
        }`}
      >
        <FontAwesomeIcon
          icon={isLoading || isSaving
            ? faSpinner
            : hasRecorded
              ? faCheck
              : faHandPointer}
          className={isLoading || isSaving ? "animate-spin motion-reduce:animate-none" : undefined}
          aria-hidden="true"
        />

        <span className="whitespace-nowrap">
          {isLoading
            ? "Loading visits"
            : isSaving
              ? "Recording visit"
              : hasRecorded
                ? "Thanks for visiting"
                : "I was here"}
        </span>

        {!isLoading && (
          <>
            <span
              aria-hidden="true"
              className="h-4 w-px bg-current opacity-30"
            />
            <span className="whitespace-nowrap font-mono text-xs tabular-nums">
              {countLabel}
            </span>
          </>
        )}
      </button>

      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {statusText}
      </span>
    </div>
  );
}
