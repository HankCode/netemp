"use client";

import { useState, useEffect } from "react";

const ScreenSizeIndicator = () => {
  const [isVisible, setIsVisible] = useState(true);

  // Only show in development mode
  useEffect(() => {
    setIsVisible(process.env.NODE_ENV === "development");
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 z-[9999] pointer-events-none">
      <div className="bg-black/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-md text-xs font-mono border border-white/20 shadow-lg">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400"></div>
          <span className="block sm:hidden">xs</span>
          <span className="hidden sm:block md:hidden">sm</span>
          <span className="hidden md:block lg:hidden">md</span>
          <span className="hidden lg:block xl:hidden">lg</span>
          <span className="hidden xl:block 2xl:hidden">xl</span>
          <span className="hidden 2xl:block">2xl</span>
        </div>
      </div>
    </div>
  );
};

export default ScreenSizeIndicator;
