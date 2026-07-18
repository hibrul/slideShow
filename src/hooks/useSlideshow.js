import { useCallback, useEffect, useRef, useState } from "react";

const AUTOPLAY_MS = 6000;
const TICK_MS = 50;

// Owns all slideshow behaviour: current index, autoplay progress, keyboard
// navigation, and swipe handling. Components just read the returned state
// and call the returned actions.
export function useSlideshow(count) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const touchStartX = useRef(null);

  const goTo = useCallback(
    (i) => {
      setIndex(((i % count) + count) % count);
      setProgress(0);
    },
    [count]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const togglePlay = useCallback(() => setPlaying((p) => !p), []);

  // Autoplay tick
  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => {
      setProgress((p) => {
        const next = p + (TICK_MS / AUTOPLAY_MS) * 100;
        if (next >= 100) {
          setIndex((i) => (i + 1) % count);
          return 0;
        }
        return next;
      });
    }, TICK_MS);
    return () => clearInterval(id);
  }, [playing, count]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, togglePlay]);

  const onTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const onTouchEnd = useCallback(
    (e) => {
      if (touchStartX.current === null) return;
      const delta = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(delta) > 50) {
        if (delta < 0) next();
        else prev();
      }
      touchStartX.current = null;
    },
    [next, prev]
  );

  return {
    index,
    playing,
    progress,
    goTo,
    next,
    prev,
    togglePlay,
    touchHandlers: { onTouchStart, onTouchEnd },
  };
}
