"use client";

import { Link } from "@/i18n/routing";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useParams } from "next/navigation";

export const NavLink = ({
  href,
  children,
  className,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) => {
  const pathname = usePathname();
  const params = useParams();
  const locale = params?.locale as string;

  // Remove locale from pathname for comparison
  const pathnameWithoutLocale = pathname.replace(`/${locale}`, "");
  const isActive = pathnameWithoutLocale === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "text-sm transition-colors hover:text-white/80",
        isActive ? "text-white font-medium" : "text-white/90",
        className
      )}
    >
      {children}
    </Link>
  );
};
