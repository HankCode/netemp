"use client";

import { Loader2 } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useEffect, useState } from "react";

const Logo = () => {
  const [mounted, setMounted] = useState(false);
  const { theme, resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Loader2 className="animate-spin w-6 h-6" />;
  }

  const currentTheme = theme === "system" ? resolvedTheme : theme;

  return (
    <Link href="/">
      {currentTheme === "dark" ? (
        <img
          alt="logo"
          className="lg:w-[135px] md:w-[168px] w-[135px]"
          src="/img/logo/nordeedge_logo_new.png"
        />
      ) : (
        <img src="/img/logo/fin.png" alt="logo" className="lg:w-[135px] md:w-[168px] w-[135px]" />
      )}
    </Link>
  );
};

export default Logo;
