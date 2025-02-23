"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { GlobeIcon } from "lucide-react";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import React, { useTransition } from "react";

export const LanguageSwitcher: React.FC = () => {
  const [isPending, startTransition] = useTransition();
  const locale = useLocale() as any;
  const router = useRouter();

  function handleLocaleChange(newLocale: string): void {
    const nextLocale = newLocale;
    startTransition(() => {
      router.replace(`/${nextLocale}`);
    });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="gap-1.5 !px-1.5 text-white">
          <GlobeIcon className="size-5" />
          <span className="uppercase text-xs">{locale}</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="text-black">
        <DropdownMenuLabel>Language</DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuCheckboxItem
          checked={locale === "en"}
          onClick={() => {
            handleLocaleChange("en");
          }}
        >
          English
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={locale === "sv"}
          onClick={() => {
            handleLocaleChange("sv");
          }}
        >
          Swedish
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
