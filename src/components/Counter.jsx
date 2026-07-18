import React from "react";

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function Counter({ index, count }) {
  return (
    <div className="counter">
      <span className="counter-current">{pad(index + 1)}</span>
      <span className="counter-bar" />
      <span className="counter-total">{pad(count)}</span>
    </div>
  );
}
