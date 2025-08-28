import React from "react";
import { ChevronRight } from "lucide-react";
import { AnimatedGradientText } from "./animated-gradient";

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
  alignBase?: AlignmentOption;
  alignSm?: AlignmentOption;
  alignLg?: AlignmentOption;
}

const HeadingKicker: React.FC<HeadingKickerProps> = ({
  children,
  from = "indigo-500",
  via = "red-300",
  to = "pink-400",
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
              "inline animate-gradient bg-gradient-to-r bg-clip-text text-transparent text-zinc-200"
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
