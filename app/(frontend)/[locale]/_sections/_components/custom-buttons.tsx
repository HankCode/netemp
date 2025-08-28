import { cn } from "@/lib/utils";
import { Button, type ButtonProps } from "@/components/ui/button";
//======================================Animated Text Gradient
export const EyeCatchingButton_v5 = ({ ...props }: ButtonProps) => {
  return (
    <Button
      {...props}
      variant="outline"
      className={cn(
        "bg-gradient-to-l text-transparent dark:text-transparent bg-clip-text animate-text-gradient font-bold dark:bg-zinc-50 bg-[length:300%] text-lg rounded-xl tracking-wide duration-[4200ms]",
        "from-zinc-500 via-zinc-950 to-zinc-600",
        "dark:from-zinc-600 dark:via-zinc-100 dark:to-zinc-600",
        props.className
      )}
    />
  );
};

export const EyeCatchingButton_v1 = ({ ...props }: ButtonProps) => {
  return (
    <div className="inline-flex relative overflow-hidden rounded-full bg-zinc-900 shadow border border-zinc-800 group p-[3px]">
      <span className="absolute inset-0 animate-[spin_5s_linear_infinite_reverse] bg-[conic-gradient(from_90deg_at_50%_50%,#4F46E5_0%,#A855F7_2%,#9333EA_4%,#EF4444_6%,#09090B_10%)] group-hover:bg-none" />
      <Button
        {...props}
        className={cn(
          "h-10 px-2 rounded-full font-semibold text-zinc-700 backdrop-blur-xl bg-zinc-900/80 shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:bg-zinc-100",
          props.className
        )}
      />
    </div>
  );
};
