"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SiteCredit } from "@/components/layout/site-credit";

const REVEAL_THRESHOLD = 140;
const CREDIT_HEIGHT = 36;
const WHEEL_RESET_MS = 180;
const COLLAPSE_SCROLL_DISTANCE = 18;

export function FooterCreditReveal({ hasFooter = true }: { hasFooter?: boolean }) {
  const [revealed, setRevealed] = useState(false);
  const [height, setHeight] = useState(0);
  const [pulling, setPulling] = useState(false);
  const revealedRef = useRef(false);
  const wheelDistanceRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    setPulling(false);
    setRevealed(true);
    setHeight(CREDIT_HEIGHT);
  }, []);

  const setPull = useCallback(
    (distance: number) => {
      if (revealedRef.current) return;
      const clamped = Math.max(0, Math.min(REVEAL_THRESHOLD, distance));
      const nextHeight = Math.round((clamped / REVEAL_THRESHOLD) * CREDIT_HEIGHT);

      setPulling(clamped > 0 && clamped < REVEAL_THRESHOLD);
      setHeight(nextHeight);

      if (clamped >= REVEAL_THRESHOLD) reveal();
    },
    [reveal]
  );

  const resetPull = useCallback(() => {
    if (revealedRef.current) return;
    wheelDistanceRef.current = 0;
    touchStartYRef.current = null;
    setPulling(false);
    setHeight(0);
  }, []);

  const collapse = useCallback(() => {
    revealedRef.current = false;
    wheelDistanceRef.current = 0;
    touchStartYRef.current = null;
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    setPulling(false);
    setRevealed(false);
    setHeight(0);
  }, []);

  useEffect(() => {
    if (!revealed) return;

    let lastScrollY = window.scrollY;
    let upwardDistance = 0;

    const handleScroll = () => {
      const nextScrollY = window.scrollY;
      const delta = nextScrollY - lastScrollY;

      if (delta < 0) {
        upwardDistance += Math.abs(delta);
        if (upwardDistance >= COLLAPSE_SCROLL_DISTANCE) collapse();
      } else if (delta > 0) {
        upwardDistance = 0;
      }

      lastScrollY = nextScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [collapse, revealed]);

  useEffect(() => {
    if (height === 0) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: revealed && !reduceMotion ? "smooth" : "auto",
    });
  }, [height, revealed]);

  useEffect(() => {
    const atBottom = () =>
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;

    const isFooterEvent = (target: EventTarget | null) =>
      !hasFooter ||
      (target instanceof Element && target.closest("[data-footer-credit]") !== null);

    const handleWheel = (event: WheelEvent) => {
      if (
        revealedRef.current ||
        event.deltaY <= 0 ||
        !isFooterEvent(event.target) ||
        !atBottom()
      ) {
        return;
      }

      event.preventDefault();
      wheelDistanceRef.current += event.deltaY;
      setPull(wheelDistanceRef.current);

      if (revealedRef.current) return;
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      resetTimerRef.current = setTimeout(() => {
        if (!revealedRef.current) resetPull();
      }, WHEEL_RESET_MS);
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (revealedRef.current || !isFooterEvent(event.target) || !atBottom()) return;
      wheelDistanceRef.current = 0;
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (
        revealedRef.current ||
        touchStartYRef.current === null ||
        !isFooterEvent(event.target) ||
        !atBottom()
      ) {
        return;
      }

      const currentY = event.touches[0]?.clientY;
      if (currentY === undefined) return;

      const distance = touchStartYRef.current - currentY;
      if (distance <= 0) return;

      event.preventDefault();
      setPull(distance);
    };

    const handleTouchEnd = () => {
      touchStartYRef.current = null;
      if (!revealedRef.current) resetPull();
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("touchcancel", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("touchcancel", handleTouchEnd);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, [hasFooter, resetPull, setPull]);

  return (
    <div
      className="overflow-hidden bg-gold"
      style={{
        height,
        transition:
          pulling || revealed ? "none" : "height 320ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      aria-hidden={!revealed}
      inert={!revealed}
    >
      <SiteCredit />
    </div>
  );
}
