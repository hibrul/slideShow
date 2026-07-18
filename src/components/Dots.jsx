import React from "react";

export default function Dots({ slides, index, onSelect }) {
  return (
    <div className="dots" aria-label="Go to slide">
      {slides.map((s, i) => (
        <button
          key={s.id}
          className={`dot ${i === index ? "active" : ""}`}
          onClick={() => onSelect(i)}
          aria-current={i === index}
        >
          <span className="dot-mark" />
          <span className="dot-tip">{s.label}</span>
        </button>
      ))}
    </div>
  );
}
