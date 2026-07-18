import React from "react";

// Text half of a slide. The `is-active` class is only present while this
// slide is the current one, and CSS keyframe animations are declared with
// animation-fill-mode so re-adding the class (on every visit) replays the
// staggered entrance every time.
export default function SlideContent({ slide, isActive }) {
  return (
    <div className={`slide-content ${isActive ? "is-active" : ""}`}>
      <div className="slide-label">{slide.label}</div>
      <h1 className="slide-title">{slide.title}</h1>
      <p className="slide-desc">{slide.desc}</p>
      <div className="slide-stats">
        {slide.stats.map((s, i) => (
          <div className="stat" key={i}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
