import React, { useMemo } from "react";

// A handful of softly floating specks, themed to the active slide's accent
// colour. Purely decorative — regenerated (via useMemo) whenever the slide
// changes so each slide feels a little different.
export default function Particles({ accent, seed }) {
  const specks = useMemo(() => {
    let s = seed || 1;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    return Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      left: rand() * 100,
      size: 3 + rand() * 6,
      duration: 10 + rand() * 14,
      delay: rand() * -20,
      drift: (rand() - 0.5) * 60,
    }));
  }, [seed]);

  return (
    <div className="particles" aria-hidden="true">
      {specks.map((s) => (
        <span
          key={s.id}
          className="speck"
          style={{
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            background: accent,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
            "--drift": `${s.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
