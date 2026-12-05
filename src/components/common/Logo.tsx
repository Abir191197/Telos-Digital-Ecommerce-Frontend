import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  textColor?: string;
  textSize?: string;
}

export function Logo({
  className = "",
  size = 34,
  showText = true,
  textColor,
  textSize,
}: LogoProps) {
  const isLightText = Boolean(textColor?.includes("white"));

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Precision Obsidian & Amber Telos Cart Emblem */}
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
        style={{ width: size, height: size }}
      >
        <rect
          x="0.5"
          y="0.5"
          width="31"
          height="31"
          rx="8.5"
          fill="#141312"
          stroke="#2A2826"
          strokeWidth="1"
        />

        {/* Continuous Carrier Frame */}
        <path
          d="M7 8.5 H10.6 L13.8 19.5 H23.6"
          stroke="#FAFAF9"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Solid Machined Cargo Wedge */}
        <path
          d="M14.6 10.4 H24.5 C25.5 10.4 26.1 11.1 25.8 12.0 L24.5 15.8 C24.3 16.5 23.7 16.9 23.0 16.9 H16.4 C15.7 16.9 15.1 16.5 14.9 15.8 L13.6 11.5 C13.35 10.65 13.75 10.4 14.6 10.4 Z"
          fill="#F59E0B"
        />

        {/* Precision Wheels */}
        <circle cx="15.0" cy="23.4" r="1.75" fill="#FAFAF9" />
        <circle cx="22.4" cy="23.4" r="1.75" fill="#FAFAF9" />
      </svg>

      {/* Editorial Brand Wordmark */}
      {showText && (
        <span
          className={`hidden sm:inline-flex items-baseline gap-1.5 font-heading select-none ${
            textSize || "text-base sm:text-[17px]"
          } ${textColor || "text-foreground"}`}
        >
          <span className="font-bold tracking-[0.04em]">TELOS</span>
          <span
            className={`text-[0.68em] font-semibold tracking-[0.18em] ${
              isLightText
                ? "text-amber-400"
                : "text-amber-600 dark:text-amber-400"
            }`}
          >
            CART
          </span>
        </span>
      )}
    </div>
  );
}
