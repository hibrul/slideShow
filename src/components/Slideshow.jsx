import React from "react";
import { SLIDES } from "../data/slides.js";
import { useSlideshow } from "../hooks/useSlideshow.js";
import SlideBackground from "./SlideBackground.jsx";
import SlideContent from "./SlideContent.jsx";
import ProgressBar from "./ProgressBar.jsx";
import Dots from "./Dots.jsx";
import Controls from "./Controls.jsx";
import Counter from "./Counter.jsx";

const COUNT = SLIDES.length;

// Shortest signed distance from `index` to `i` around a circular track of
// length COUNT — this is what makes the carousel wrap from the last slide
// back to the first (or vice-versa) the short way instead of spinning
// through every slide in between.
function offsetOf(i, index) {
  let diff = i - index;
  if (diff > COUNT / 2) diff -= COUNT;
  if (diff < -COUNT / 2) diff += COUNT;
  return diff;
}

export default function Slideshow() {
  const { index, playing, progress, goTo, next, prev, togglePlay, touchHandlers } = useSlideshow(COUNT);

  return (
    <div className="slideshow" {...touchHandlers}>
      <div className="slideshow-track">
        {SLIDES.map((slide, i) => {
          const offset = offsetOf(i, index);
          const isActive = offset === 0;
          const visible = Math.abs(offset) <= 1;
          return (
            <div
              key={slide.id}
              className="slide"
              style={{
                transform: `translateX(${offset * 100}%)`,
                opacity: visible ? 1 : 0,
                pointerEvents: isActive ? "auto" : "none",
                zIndex: isActive ? 2 : 1,
              }}
            >
              <SlideBackground slide={slide} isActive={isActive} />
              <div className="slide-overlay">
                <div className="slide-overlay-inner">
                  <SlideContent slide={slide} isActive={isActive} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <header className="chrome chrome-top">
        <ProgressBar count={COUNT} index={index} progress={progress} onSelect={goTo} />
        <div className="chrome-top-row">
          <div className="brand-mark">বাংলাদেশের সাত রঙ</div>
          <Counter index={index} count={COUNT} />
        </div>
      </header>

      <Dots slides={SLIDES} index={index} onSelect={goTo} />

      <footer className="chrome chrome-bottom">
        <Controls playing={playing} onPrev={prev} onNext={next} onToggle={togglePlay} />
      </footer>
    </div>
  );
}
