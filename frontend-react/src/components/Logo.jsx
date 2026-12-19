import React from "react";

export default function Logo() {
  return (
    <div className="rentcar-logo">
      <svg
        width="65"
        height="45"
        viewBox="0 0 80 50"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="roadGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#0038CC" />
            <stop offset="100%" stopColor="#1677FF" />
          </linearGradient>
        </defs>

        <path
          d="M2 45 Q24 8 76 3 Q48 15 43 45 Z"
          fill="url(#roadGradient)"
        />

        <path
          d="M23 45 Q36 17 70 5"
          stroke="white"
          strokeWidth="2.8"
          strokeDasharray="9 6"
          fill="none"
        />
      </svg>

      <span>Rent-Car</span>
    </div>
  );
}