import React from "react";

// Flat, minimal scene illustrations — one per slide. Kept intentionally
// simple (a few shapes) so they read clearly as silhouettes at any size
// and animate cheaply.
function Sundarbans({ accent }) {
  return (
    <g>
      <path d="M0,230 Q100,190 200,225 T400,220 V300 H0 Z" fill="rgba(0,0,0,0.28)" />
      <path d="M0,255 Q120,215 220,245 T400,240 V300 H0 Z" fill="rgba(0,0,0,0.4)" />
      {[40, 100, 160, 230, 300, 355].map((x, i) => (
        <path key={i} d={`M${x},260 L${x - 14},220 L${x},235 L${x + 14},220 Z`} fill="rgba(0,0,0,0.5)" />
      ))}
      <g transform="translate(260,205)">
        <path d="M0,40 C4,20 24,14 44,20 C58,24 66,18 70,10 C68,24 58,32 50,34 L56,44 L46,42 L40,50 L34,42 C16,44 2,44 0,40 Z" fill={accent} opacity="0.9" />
      </g>
    </g>
  );
}

function CoxsBazar({ accent }) {
  return (
    <g>
      <circle cx="320" cy="80" r="34" fill={accent} opacity="0.85" />
      <path d="M0,190 Q100,165 200,190 T400,185 V300 H0 Z" fill="rgba(0,0,0,0.25)" />
      <path d="M0,225 Q120,195 220,220 T400,215 V300 H0 Z" fill="rgba(0,0,0,0.38)" />
      <path d="M0,260 Q140,235 240,258 T400,252 V300 H0 Z" fill="rgba(0,0,0,0.52)" />
    </g>
  );
}

function Sylhet({ accent }) {
  return (
    <g>
      <path d="M0,240 Q80,180 160,235 T320,220 T400,235 V300 H0 Z" fill="rgba(0,0,0,0.3)" />
      <path d="M0,265 Q90,215 180,258 T340,245 T400,258 V300 H0 Z" fill="rgba(0,0,0,0.45)" />
      {Array.from({ length: 5 }).map((_, r) =>
        Array.from({ length: 6 }).map((__, c) => (
          <circle key={`${r}-${c}`} cx={30 + c * 65 + (r % 2) * 20} cy={272 + r * 6} r="3.4" fill={accent} opacity={0.5 - r * 0.06} />
        ))
      )}
    </g>
  );
}

function SaintMartin({ accent }) {
  return (
    <g>
      <path d="M0,255 Q100,225 200,252 T400,248 V300 H0 Z" fill="rgba(0,0,0,0.3)" />
      <path d="M0,275 Q120,250 220,270 T400,265 V300 H0 Z" fill="rgba(0,0,0,0.42)" />
      <g transform="translate(230,190)" fill={accent} opacity="0.9">
        <path d="M20,0 L26,16 L42,16 L29,26 L34,42 L20,32 L6,42 L11,26 L-2,16 L14,16 Z" />
      </g>
      <circle cx="150" cy="170" r="5" fill={accent} opacity="0.6" />
      <circle cx="175" cy="185" r="3.2" fill={accent} opacity="0.5" />
    </g>
  );
}

function Bandarban({ accent }) {
  return (
    <g>
      <path d="M0,230 L70,150 L120,205 L180,120 L250,210 L300,160 L400,230 V300 H0 Z" fill="rgba(0,0,0,0.32)" />
      <path d="M0,260 L90,190 L150,235 L210,165 L270,240 L330,200 L400,255 V300 H0 Z" fill="rgba(0,0,0,0.48)" />
      <ellipse cx="120" cy="145" rx="46" ry="14" fill={accent} opacity="0.55" />
      <ellipse cx="270" cy="165" rx="34" ry="11" fill={accent} opacity="0.4" />
    </g>
  );
}

function OldDhaka({ accent }) {
  return (
    <g>
      <path d="M0,300 V235 H30 V210 H55 V235 H80 V190 A20,20 0 0 1 120,190 V235 H150 V215 H175 V235 H210 V180 A26,26 0 0 1 262,180 V235 H300 V220 H330 V235 H400 V300 Z" fill="rgba(0,0,0,0.42)" />
      <circle cx="120" cy="180" r="7" fill={accent} opacity="0.8" />
      <circle cx="236" cy="170" r="8" fill={accent} opacity="0.8" />
    </g>
  );
}

function Paharpur({ accent }) {
  return (
    <g>
      <path d="M0,300 V260 H400 V300 Z" fill="rgba(0,0,0,0.35)" />
      {[
        { y: 260, w: 260, x: 70 },
        { y: 230, w: 200, x: 100 },
        { y: 200, w: 140, x: 130 },
        { y: 170, w: 80, x: 160 },
      ].map((s, i) => (
        <rect key={i} x={s.x} y={s.y} width={s.w} height="34" fill="rgba(0,0,0,0.45)" opacity={0.6 + i * 0.08} />
      ))}
      <rect x="188" y="145" width="24" height="26" fill={accent} opacity="0.85" />
    </g>
  );
}

const SCENES = {
  sundarbans: Sundarbans,
  coxsbazar: CoxsBazar,
  sylhet: Sylhet,
  saintmartin: SaintMartin,
  bandarban: Bandarban,
  olddhaka: OldDhaka,
  paharpur: Paharpur,
};

export default function SlideIcon({ icon, accent }) {
  const Scene = SCENES[icon];
  if (!Scene) return null;
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="slide-scene-svg" aria-hidden="true">
      <Scene accent={accent} />
    </svg>
  );
}
