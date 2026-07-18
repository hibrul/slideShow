import React from "react";
import SlideIcon from "./icons/SlideIcon.jsx";
import Particles from "./Particles.jsx";

// The visual half of a slide: gradient sky, a slow Ken Burns zoom while
// active, a parallax scene illustration, floating particles, and a bottom
// vignette so the text overlay always stays legible.
export default function SlideBackground({ slide, isActive, seed }) {
  const { from, to, accent } = slide.colors;

  return (
    <div
      className={`slide-bg ${isActive ? "kenburns" : ""}`}
      style={{ background: `linear-gradient(160deg, ${from} 0%, ${to} 100%)` }}
    >
      <div className="scene-layer scene-layer--back" style={{ opacity: 0.5 }}>
        <SlideIcon icon={slide.icon} accent={accent} />
      </div>
      <div className="scene-layer scene-layer--front">
        <SlideIcon icon={slide.icon} accent={accent} />
      </div>
      {isActive && <Particles accent={accent} seed={slide.id.length + slide.title.length} />}
      <div className="vignette" />
      <div className="vignette-bottom" />
    </div>
  );
}
