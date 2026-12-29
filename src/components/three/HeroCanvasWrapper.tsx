"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ModelErrorBoundary } from "./ModelErrorBoundary";

const HeroCarbonScene = dynamic(() => import("./HeroCarbonScene"), {
  ssr: false,
  loading: () => <ScenePlaceholderVisual />,
});

function ScenePlaceholderVisual() {
  return <div className="h-full w-full" aria-hidden="true" />;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function HeroCanvasWrapper() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { rootMargin: "120px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (containerRef.current && !reducedMotion) {
        const amount = Math.min(window.scrollY * 0.12, 90);
        containerRef.current.style.transform = `translate3d(${amount}px, ${amount * -0.22}px, 0)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion]);

  return (
    <div ref={containerRef} className="relative h-full w-full">
      {reducedMotion ? (
        <div className="h-full w-full" aria-label="Static charcoal preview" />
      ) : isVisible ? (
        <ModelErrorBoundary>
          <HeroCarbonScene />
        </ModelErrorBoundary>
      ) : (
        <ScenePlaceholderVisual />
      )}
    </div>
  );
}
