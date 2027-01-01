"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SITE_OWNER } from "@/lib/constants";

const MINIMUM_REVEAL_MS = 2_500;
const EXIT_DURATION_MS = 360;
const MAXIMUM_READY_WAIT_MS = 2_400;

type LoaderPhase = "waiting" | "exiting" | "hidden";

export default function PortfolioLoader() {
  const [phase, setPhase] = useState<LoaderPhase>("waiting");

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.portfolioLoader !== "show") return;

    const bodyOverflow = document.body.style.overflow;
    const content = Array.from(document.body.children)
      .filter(
        (element): element is HTMLElement =>
          element instanceof HTMLElement &&
          element.tagName !== "SCRIPT" &&
          !element.classList.contains("portfolio-loader"),
      )
      .map((element) => ({
        element,
        inert: element.inert,
        ariaHidden: element.getAttribute("aria-hidden"),
      }));

    document.body.style.overflow = "hidden";
    content.forEach(({ element }) => {
      element.inert = true;
      element.setAttribute("aria-hidden", "true");
    });

    let releaseTimer: number | undefined;
    let exitTimer: number | undefined;
    let fallbackTimer: number | undefined;
    let released = false;

    const restorePage = () => {
      if (released) return;
      released = true;

      document.body.style.overflow = bodyOverflow;
      content.forEach(({ element, inert, ariaHidden }) => {
        element.inert = inert;
        if (ariaHidden === null) {
          element.removeAttribute("aria-hidden");
        } else {
          element.setAttribute("aria-hidden", ariaHidden);
        }
      });
    };

    const finish = () => {
      restorePage();
      delete root.dataset.portfolioLoader;
      delete root.dataset.portfolioLoaderStartedAt;
      setPhase("hidden");
    };

    const exit = () => {
      if (released) return;
      clearTimeout(fallbackTimer);
      window.removeEventListener("load", exitWhenReady);
      setPhase("exiting");
      exitTimer = window.setTimeout(finish, EXIT_DURATION_MS);
    };

    const exitWhenReady = () => {
      const startedAt = Number(root.dataset.portfolioLoaderStartedAt);
      const elapsed = Number.isFinite(startedAt)
        ? performance.now() - startedAt
        : 0;
      const remaining = Math.max(0, MINIMUM_REVEAL_MS - elapsed);
      clearTimeout(releaseTimer);
      releaseTimer = window.setTimeout(exit, remaining);
    };

    if (document.readyState === "complete") {
      exitWhenReady();
    } else {
      window.addEventListener("load", exitWhenReady, { once: true });
      fallbackTimer = window.setTimeout(exitWhenReady, MAXIMUM_READY_WAIT_MS);
    }

    return () => {
      clearTimeout(releaseTimer);
      clearTimeout(exitTimer);
      clearTimeout(fallbackTimer);
      window.removeEventListener("load", exitWhenReady);
      restorePage();
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      className="portfolio-loader"
      data-phase={phase}
      role="status"
      aria-label="Loading portfolio"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="portfolio-loader__atmosphere" aria-hidden="true" />

      <div className="portfolio-loader__lockup">
        <div className="portfolio-loader__mark">
          <Image
            src="/logo-icon.svg"
            alt=""
            width={108}
            height={62}
            loading="eager"
            unoptimized
          />
        </div>

        <p className="portfolio-loader__name">{SITE_OWNER}</p>

        <div className="portfolio-loader__status">
          <span className="portfolio-loader__line" aria-hidden="true">
            <span className="portfolio-loader__line-fill" />
          </span>
          <span className="portfolio-loader__label">Loading portfolio</span>
        </div>
      </div>
    </div>
  );
}
