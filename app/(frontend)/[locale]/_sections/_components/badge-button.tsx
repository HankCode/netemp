import React from "react";
import { SparklesIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";

const BadgeButton = () => {
  return (
    <Badge
      variant="outline"
      className="mb-3 cursor-pointer rounded-[14px] border border-black/50 bg-pink-400 text-base md:left-6 text-zinc-300"
    >
      <SparklesIcon className=" mr-2  fill-[#EEBDE0] stroke-1 text-neutral-800" />
      Empowering Businesses of Tomorrow
    </Badge>
  );
};

export default BadgeButton;
