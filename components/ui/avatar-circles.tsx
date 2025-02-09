"use client";

import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface Avatar {
  imageUrl: string;
  profileUrl: string;
  name: string;
  role: string;
  email?: string;
}

interface AvatarCirclesProps {
  className?: string;
  numPeople?: number;
  avatarUrls: Avatar[];
}

export const AvatarCircles = ({ numPeople, className, avatarUrls }: AvatarCirclesProps) => {
  return (
    <span className={cn("inline-flex -space-x-4 rtl:space-x-reverse", className)}>
      {avatarUrls.map((avatar, index) => (
        <Popover key={index}>
          <PopoverTrigger asChild>
            <div
              role="button"
              tabIndex={0}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-full cursor-pointer"
            >
              <img
                className="h-10 w-10 rounded-full border-2 border-white dark:border-zinc-800 transition-transform hover:scale-105"
                src={avatar.imageUrl}
                width={40}
                height={40}
                alt={`Avatar of ${avatar.name}`}
              />
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-4">
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <img className="h-12 w-12 rounded-full" src={avatar.imageUrl} alt={avatar.name} />
                <div>
                  <h4 className="font-semibold">{avatar.name}</h4>
                  <p className="text-sm text-zinc-500 dark:text-zinc-600">{avatar.role}</p>
                </div>
              </div>
              <div className="pt-2">
                <p className="text-sm text-zinc-500 dark:text-zinc-600">{avatar.email}</p>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      ))}
      {(numPeople ?? 0) > 0 && (
        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-black text-center text-xs font-medium text-white hover:bg-zinc-600 dark:border-zinc-800 dark:bg-white dark:text-black">
          +{numPeople}
        </div>
      )}
    </span>
  );
};

export default AvatarCircles;
