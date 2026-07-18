import React from "react";

// Instagram-story style segmented progress bar: one segment per slide,
// filled proportionally for the active slide, full for past slides.
export default function ProgressBar({ count, index, progress, onSelect }) {
  return (
    <div className="progress-row" role="tablist" aria-label="Slide progress">
      {Array.from({ length: count }).map((_, i) => {
        const fill = i < index ? 100 : i === index ? progress : 0;
        return (
          <button
            key={i}
            className="progress-seg"
            role="tab"
            aria-selected={i === index}
            onClick={() => onSelect(i)}
          >
            <span className="progress-fill" style={{ width: `${fill}%` }} />
          </button>
        );
      })}
    </div>
  );
}
