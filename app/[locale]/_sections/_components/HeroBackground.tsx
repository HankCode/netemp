"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const HeroBackground = () => {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't render the theme-dependent content until mounted
  if (!mounted) {
    return (
      <div className="fixed inset-0 w-full h-full transition-colors duration-300 bg-white dark:bg-black" />
    );
  }

  // Use resolvedTheme instead of theme to get the actual current theme
  const currentTheme =
    resolvedTheme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : resolvedTheme;

  return (
    <div className="fixed inset-0 w-full h-full transition-colors duration-300">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1920 1080"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="gradLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: "#ffffff", stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: "#e5e7eb", stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: "#ffffff", stopOpacity: 1 }} />
          </linearGradient>
          <linearGradient id="gradDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: "#000000", stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: "#111827", stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: "#000000", stopOpacity: 1 }} />
          </linearGradient>
          <pattern
            id="patternLight"
            x="0"
            y="0"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="40"
              cy="40"
              r="35"
              fill="none"
              stroke="url(#gradLight)"
              strokeWidth="2"
              opacity="0.15"
            />
            <circle
              cx="40"
              cy="40"
              r="25"
              fill="none"
              stroke="url(#gradLight)"
              strokeWidth="2"
              opacity="0.15"
            />
          </pattern>
          <pattern
            id="patternDark"
            x="0"
            y="0"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="40"
              cy="40"
              r="35"
              fill="none"
              stroke="url(#gradDark)"
              strokeWidth="2"
              opacity="0.2"
            />
            <circle
              cx="40"
              cy="40"
              r="25"
              fill="none"
              stroke="url(#gradDark)"
              strokeWidth="2"
              opacity="0.2"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={currentTheme === "dark" ? "#000000" : "#ffffff"} />
        <rect
          width="100%"
          height="100%"
          fill={`url(#pattern${currentTheme === "dark" ? "Dark" : "Light"})`}
        />
        <rect
          width="100%"
          height="100%"
          fill={`url(#grad${currentTheme === "dark" ? "Dark" : "Light"})`}
          opacity="0.8"
        />
      </svg>
    </div>
  );
};

export default HeroBackground;
