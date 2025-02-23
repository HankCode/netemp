import { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type AlignmentOption = "left" | "center" | "right";

export interface AnimatedGradientTextProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
  alignBase?: AlignmentOption; // Base alignment (xs/mobile)
  alignSm?: AlignmentOption; // sm breakpoint and up
  alignLg?: AlignmentOption; // lg breakpoint and up
}

export function AnimatedGradientText({
  children,
  className,
  alignBase = "center",
  alignSm,
  alignLg,
  ...props
}: AnimatedGradientTextProps) {
  // Base alignment classes (mobile first)
  const baseClasses = {
    left: "mx-0 justify-start",
    center: "mx-auto justify-center",
    right: "ml-auto justify-end",
  }[alignBase];

  // Responsive classes
  const smClasses = alignSm
    ? {
        left: "sm:mx-0 sm:justify-start",
        center: "sm:mx-auto sm:justify-center",
        right: "sm:ml-auto sm:justify-end",
      }[alignSm]
    : "";

  const lgClasses = alignLg
    ? {
        left: "lg:mx-0 lg:justify-start",
        center: "lg:mx-auto lg:justify-center",
        right: "lg:ml-auto lg:justify-end",
      }[alignLg]
    : "";

  return (
    <div
      className={cn(
        "group relative flex max-w-fit flex-row items-center rounded-2xl px-4 py-1.5 text-sm font-medium transition-shadow duration-500 ease-out",
        baseClasses,
        smClasses,
        lgClasses,
        className
      )}
      {...props}
    >
      <div
        className={`absolute inset-0 block h-full w-full animate-gradient bg-gradient-to-r from-indigo-200/40 via-[#9c40ff]/50 to-green-500/50 bg-[length:var(--bg-size)_100%] p-[1px] ![mask-composite:subtract] [border-radius:inherit] [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]`}
      />

      {children}
    </div>
  );
}
