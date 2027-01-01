"use client";

import { motion, useScroll, useTransform } from "motion/react";
import type { RefObject } from "react";
import { useSkipParallax } from "@/hooks/useSkipParallax";

interface ParallaxLayer {
  className: string;
  y: [number, number];
}

interface SectionParallaxProps {
  targetRef: RefObject<HTMLElement | null>;
  first: ParallaxLayer;
  second: ParallaxLayer;
}

function DesktopParallax({
  targetRef,
  first,
  second,
}: SectionParallaxProps) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });
  const firstY = useTransform(scrollYProgress, [0, 1], first.y);
  const secondY = useTransform(scrollYProgress, [0, 1], second.y);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ y: firstY }}
        className={first.className}
      />
      <motion.div
        aria-hidden="true"
        style={{ y: secondY }}
        className={second.className}
      />
    </>
  );
}

export default function SectionParallax(props: SectionParallaxProps) {
  const skipParallax = useSkipParallax();

  if (skipParallax) return null;

  return <DesktopParallax {...props} />;
}
