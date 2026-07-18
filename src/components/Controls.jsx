import React from "react";

function IconPlay() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
function IconPause() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
  );
}
function IconArrow({ flip }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" style={{ transform: flip ? "scaleX(-1)" : "none" }}>
      <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Controls({ playing, onPrev, onNext, onToggle }) {
  return (
    <div className="controls">
      <button className="ctrl-btn" onClick={onPrev} aria-label="Previous slide">
        <IconArrow flip />
      </button>
      <button className="ctrl-btn ctrl-btn--play" onClick={onToggle} aria-label={playing ? "Pause" : "Play"}>
        {playing ? <IconPause /> : <IconPlay />}
      </button>
      <button className="ctrl-btn" onClick={onNext} aria-label="Next slide">
        <IconArrow />
      </button>
    </div>
  );
}
