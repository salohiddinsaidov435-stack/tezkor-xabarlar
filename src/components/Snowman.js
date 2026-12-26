import React from "react";

function Snowman() {
  return (
    <div
      className="fixed bottom-1 right-2 z-40 pointer-events-none select-none drop-shadow-2xl hidden xl:block animate-gentle-bob"
      aria-hidden="true"
    >
      <svg
        width="82"
        height="104"
        viewBox="0 0 120 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soya */}
        <ellipse cx="60" cy="142" rx="34" ry="7" fill="rgba(15, 23, 42, 0.35)" />

        {/* Pastki shar */}
        <circle
          cx="60"
          cy="112"
          r="30"
          fill="url(#snowGrad)"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />

        {/* O'rta shar */}
        <circle
          cx="60"
          cy="74"
          r="22"
          fill="url(#snowGrad)"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />

        {/* Tugmalar */}
        <circle cx="60" cy="68" r="2.8" fill="#1E293B" />
        <circle cx="60" cy="78" r="2.8" fill="#1E293B" />
        <circle cx="60" cy="100" r="2.8" fill="#1E293B" />

        {/* Chap qo'li */}
        <path
          d="M39 72 L16 56 M24 62 L18 50 M22 60 L12 62"
          stroke="#78350F"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* O'ng qo'li (silkituvchi animatsiya bilan) */}
        <g className="animate-wave-hand">
          <path
            d="M81 72 L104 56 M96 62 L102 50 M98 60 L108 62"
            stroke="#78350F"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>

        {/* Bosh */}
        <circle
          cx="60"
          cy="42"
          r="17"
          fill="url(#snowGrad)"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />

        {/* Sharf */}
        <path
          d="M44 55 Q60 63 76 55"
          stroke="#E11D48"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path d="M68 57 L74 80 L64 78 L62 59 Z" fill="#E11D48" />
        <path d="M65 74 L73 75" stroke="#FDA4AF" strokeWidth="2" />

        {/* Ko'zlari (pirpirash animatsiyasi bilan) */}
        <g className="animate-blink">
          <circle cx="54" cy="39" r="2.4" fill="#0F172A" />
          <circle cx="66" cy="39" r="2.4" fill="#0F172A" />
        </g>

        {/* Sabzi burun */}
        <path d="M60 42 L76 46 L60 47 Z" fill="#F97316" />

        {/* Tabassum */}
        <circle cx="53" cy="48" r="1.2" fill="#334155" />
        <circle cx="57" cy="50" r="1.2" fill="#334155" />
        <circle cx="61" cy="50" r="1.2" fill="#334155" />
        <circle cx="65" cy="48" r="1.2" fill="#334155" />

        {/* Shlyapa */}
        <ellipse cx="60" cy="27" rx="20" ry="4.5" fill="#1E293B" />
        <rect x="46" y="8" width="28" height="19" rx="3" fill="#0F172A" />
        <rect x="46" y="21" width="28" height="4" fill="#E11D48" />

        <defs>
          <radialGradient id="snowGrad" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

export default Snowman;