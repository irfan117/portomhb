import React from "react";

export function DaliMaskSvg({ className = "w-12 h-16", glow = false }) {
  return (
    <svg
      viewBox="0 0 100 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${glow ? "drop-shadow-[0_0_20px_rgba(217,28,36,0.65)]" : ""}`}
    >
      <defs>
        <radialGradient id="maskSkin" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#FAF4E6" />
          <stop offset="70%" stopColor="#E9DFC9" />
          <stop offset="100%" stopColor="#C9B896" />
        </radialGradient>
        <linearGradient id="hoodRed" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D91C24" />
          <stop offset="45%" stopColor="#A71920" />
          <stop offset="100%" stopColor="#4A070A" />
        </linearGradient>
      </defs>

      {/* Hood Outer Collar */}
      <path
        d="M50 2 C20 15, 6 45, 8 95 C12 118, 30 128, 50 128 C70 128, 88 118, 92 95 C94 45, 80 15, 50 2 Z"
        fill="url(#hoodRed)"
      />

      {/* Inner Face Mask (Salvador Dalí silhouette) */}
      <path
        d="M50 14 C32 14, 22 28, 22 55 C22 84, 34 112, 50 118 C66 112, 78 84, 78 55 C78 28, 68 14, 50 14 Z"
        fill="url(#maskSkin)"
        stroke="#101010"
        strokeWidth="1.5"
      />

      {/* Forehead Expression Lines */}
      <path d="M40 26 Q50 28 60 26" stroke="#89847D" strokeWidth="1" strokeLinecap="round" />
      <path d="M38 31 Q50 33 62 31" stroke="#89847D" strokeWidth="0.8" strokeLinecap="round" />

      {/* Exaggerated Dramatic Arched Eyebrows */}
      <path
        d="M28 42 Q38 32 46 41"
        stroke="#101010"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M72 42 Q62 32 54 41"
        stroke="#101010"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Intense Wide Eyes */}
      <ellipse cx="37" cy="48" rx="6" ry="4.5" fill="#101010" />
      <ellipse cx="63" cy="48" rx="6" ry="4.5" fill="#101010" />
      <circle cx="36" cy="46.5" r="1.5" fill="#FFFFFF" />
      <circle cx="62" cy="46.5" r="1.5" fill="#FFFFFF" />

      {/* Prominent Aquiline Nose */}
      <path
        d="M50 43 L48 68 L53 72 L47 73"
        stroke="#101010"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Iconic Salvador Dalí Upturned Thin Mustache */}
      <path
        d="M22 64 Q38 78 50 78 Q62 78 78 64"
        stroke="#101010"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M22 64 Q18 56 16 52"
        stroke="#101010"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M78 64 Q82 56 84 52"
        stroke="#101010"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Smirking Stern Lips */}
      <path
        d="M42 88 Q50 90 58 88"
        stroke="#A71920"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Sharp Chin Point */}
      <path d="M46 102 Q50 106 54 102" stroke="#89847D" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
