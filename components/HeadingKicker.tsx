import React from "react";
import { ChevronRight } from "lucide-react";
import { AnimatedGradientText } from "./animated-gradient";

// Utility function for conditional class names
const cn = (...classes: (string | boolean | undefined)[]): string => {
  return classes.filter(Boolean).join(" ");
};

type AlignmentOption = "left" | "center" | "right";

interface HeadingKickerProps {
  children: React.ReactNode;
  from?: string;
  via?: string;
  to?: string;
  showIcon?: boolean;
  className?: string;
  alignBase?: AlignmentOption; // Base alignment (xs/mobile)
  alignSm?: AlignmentOption; // sm breakpoint and up
  alignLg?: AlignmentOption; // lg breakpoint and up
}

const HeadingKicker: React.FC<HeadingKickerProps> = ({
  children,
  from = "#ffaa40",
  via = "#9c40ff",
  to = "#ffaa40",
  showIcon = true,
  className = "",
  alignBase = "center",
  alignSm,
  alignLg,
}) => {
  // Base alignment classes (mobile first)
  const baseClasses = {
    left: "items-start",
    center: "items-center",
    right: "items-end",
  }[alignBase];

  // Responsive classes
  const smClasses = alignSm
    ? {
        left: "sm:items-start",
        center: "sm:items-center",
        right: "sm:items-end",
      }[alignSm]
    : "";

  const lgClasses = alignLg
    ? {
        left: "lg:items-start",
        center: "lg:items-center",
        right: "lg:items-end",
      }[alignLg]
    : "";

  return (
    <div className={cn("z-10 mb-2 flex w-full", baseClasses, smClasses, lgClasses, className)}>
      <AnimatedGradientText alignBase={alignBase} alignSm={alignSm} alignLg={alignLg}>
        <div className="group flex items-center">
          <span
            className={cn(
              "inline animate-gradient bg-gradient-to-r bg-clip-text text-transparent",
              `from-[${from}] via-[${via}] to-[${to}]` // ✅ Apply Tailwind classes correctly
            )}
          >
            {children}
          </span>
          {showIcon && (
            <ChevronRight className="ml-1 size-3 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5" />
          )}
        </div>
      </AnimatedGradientText>
    </div>
  );
};

export default HeadingKicker;
