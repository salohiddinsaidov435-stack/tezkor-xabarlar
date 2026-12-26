import React from "react";

function FestiveDecoration({
  width = 260,
  height = 120,
  dropLeft = 60,
  dropRight = 60,
  className = "",
}) {
  const bulbs = [
    { x: 32, y: 24, color: "#ff3b5c", delay: "0s" },
    { x: 74, y: 36, color: "#ffd166", delay: "0.25s" },
    { x: 118, y: 28, color: "#38bdf8", delay: "0.5s" },
    { x: 162, y: 38, color: "#fb923c", delay: "0.75s" },
    { x: 206, y: 26, color: "#e879f9", delay: "1s" },
    { x: 238, y: 34, color: "#4ade80", delay: "1.25s" },
  ];

  const wirePath = `M 8 ${dropLeft} Q ${width * 0.28} 6, ${width * 0.5} 28 T ${
    width - 8
  } ${dropRight}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      className={`pointer-events-none select-none overflow-visible ${className}`}
      aria-hidden="true"
    >
      <defs>
        <filter id="bulbGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="pineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>
      </defs>

      {/* Qorli novda / sim */}
      <path
        d={wirePath}
        stroke="url(#pineGrad)"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d={wirePath}
        stroke="#f8fafc"
        strokeWidth="2"
        strokeDasharray="10 8"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Shisha lampochkalar */}
      {bulbs.map((b, i) => {
        const clampedX = Math.min(Math.max(b.x, 16), width - 16);
        return (
          <g
            key={i}
            style={{
              animation: `festive-blink 2.2s ease-in-out ${b.delay} infinite`,
            }}
          >
            {/* Patron */}
            <rect
              x={clampedX - 4}
              y={b.y - 6}
              width="8"
              height="6"
              rx="1.5"
              fill="#334155"
            />
            {/* Nur */}
            <circle
              cx={clampedX}
              cy={b.y + 8}
              r="11"
              fill={b.color}
              opacity="0.28"
              filter="url(#bulbGlow)"
            />
            {/* Lampochka */}
            <ellipse
              cx={clampedX}
              cy={b.y + 8}
              rx="6.2"
              ry="9.5"
              fill={b.color}
            />
            {/* Yaltiroq nuqta */}
            <circle
              cx={clampedX - 2.2}
              cy={b.y + 4.5}
              r="2"
              fill="#ffffff"
              opacity="0.85"
            />
          </g>
        );
      })}
    </svg>
  );
}

export default FestiveDecoration;