const HeroBackground = () => {
  return (
    <div className="fixed inset-0 w-full h-full">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1920 1080"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: "#000000", stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: "#111827", stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: "#000000", stopOpacity: 1 }} />
          </linearGradient>

          <linearGradient id="subtleGlow" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" style={{ stopColor: "#ffffff", stopOpacity: 0.03 }} />
            <stop offset="50%" style={{ stopColor: "#ffffff", stopOpacity: 0.02 }} />
            <stop offset="100%" style={{ stopColor: "#ffffff", stopOpacity: 0.03 }} />
          </linearGradient>

          <pattern id="pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            <circle
              cx="40"
              cy="40"
              r="35"
              fill="none"
              stroke="url(#grad)"
              strokeWidth="2"
              opacity="0.2"
            />
            <circle
              cx="40"
              cy="40"
              r="25"
              fill="none"
              stroke="url(#grad)"
              strokeWidth="2"
              opacity="0.2"
            />
            <circle
              cx="40"
              cy="40"
              r="15"
              fill="none"
              stroke="#ffffff"
              strokeWidth="0.5"
              opacity="0.05"
            />
          </pattern>

          <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#ffffff" opacity="0.03" />
          </pattern>

          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="blur" operator="over" />
          </filter>
        </defs>

        {/* Base dark background */}
        <rect width="100%" height="100%" fill="#000000" />

        {/* Subtle patterns */}
        <rect width="100%" height="100%" fill="url(#pattern)" />
        <rect width="100%" height="100%" fill="url(#dots)" />

        {/* Gradient overlay */}
        <rect width="100%" height="100%" fill="url(#grad)" opacity="0.8" />

        {/* Subtle light effect */}
        <rect width="100%" height="100%" fill="url(#subtleGlow)" />

        {/* Additional decorative elements */}
        <g opacity="0.05" filter="url(#glow)">
          <path
            d="M0 400 Q 480 500, 960 400 T 1920 400"
            stroke="#ffffff"
            strokeWidth="0.5"
            fill="none"
          />
          <path
            d="M0 600 Q 480 700, 960 600 T 1920 600"
            stroke="#ffffff"
            strokeWidth="0.5"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );
};

export default HeroBackground;
