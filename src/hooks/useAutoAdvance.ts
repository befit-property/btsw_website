"use client";

import { useCallback, useEffect, useState } from "react";

interface Options {
  count: number;
  intervalMs: number;
  /** Start paused, e.g. when the user prefers reduced motion. */
  initiallyPaused?: boolean;
}

/**
 * Index that advances on a timer, with pause/resume and a manual `select`
 * that restarts the timer. Changing `cycle` restarts progress indicators.
 */
export function useAutoAdvance({ count, intervalMs, initiallyPaused = false }: Options) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(initiallyPaused);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (paused || count < 2) return;
    const id = window.setTimeout(() => {
      setIndex((i) => (i + 1) % count);
      setCycle((c) => c + 1);
    }, intervalMs);
    return () => window.clearTimeout(id);
  }, [paused, count, intervalMs, cycle]);

  const select = useCallback((next: number) => {
    setIndex(next);
    setCycle((c) => c + 1);
  }, []);

  return { index, select, paused, setPaused, cycle };
}
