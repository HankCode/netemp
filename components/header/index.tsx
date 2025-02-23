"use client";

import React, { useState, useEffect } from "react";
import { LanguageSwitcher } from "../LanguageSwitcher";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import ConsultationDialog from "../consultation-dialog";
import { useTranslations } from "next-intl";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { NavLink } from "./navlink";
import { navigationItems } from "@/lib/constants";

const Header = () => {
  const t = useTranslations("Common");
  const [loading, setLoading] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handlePulseEffect = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 600);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div
        className={cn(
          "relative transition-colors duration-300 ease-in-out",
          isScrolled
            ? "bg-gradient-to-b from-[#020305]/90 to-[#020305]/100 backdrop-blur-sm"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto w-full md:px-20 sm:px-10 px-4">
          <header
            className={`${
              isScrolled ? "h-12 xl:h-16" : "xl:h-24 h-16"
            } flex items-center justify-between`}
          >
            <Link
              href="/"
              className={cn("transform transition-transform duration-300 ease-in-out origin-left")}
            >
              <img
                alt="logo"
                className={`${
                  isScrolled ? "xl:w-44 w-36" : "xl:w-56 w-40"
                } hover:scale-105 transition-all duration-300 ease-in-out cursor-pointer`}
                src="/img/logo/nordedge_transp_whitex.png"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <div className="flex items-center space-x-6 px-4">
                {navigationItems.map((item) => (
                  <NavLink key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                    {item.label}
                  </NavLink>
                ))}
              </div>
              <LanguageSwitcher />
              <ConsultationDialog
                button={
                  <Button
                    variant="default"
                    size="header"
                    className="text-white bg-gradient-to-br from-purple-700 via-indigo-600 to-primary"
                  >
                    {t("contact-button")}
                  </Button>
                }
              />
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden flex items-center space-x-4">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-white">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] bg-[#020305]/95 border-gray-800">
                  <div className="flex flex-col space-y-6 mt-10">
                    <div className="flex flex-col space-y-3">
                      {navigationItems.map((item) => (
                        <NavLink key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                          {item.label}
                        </NavLink>
                      ))}
                    </div>
                    <LanguageSwitcher />
                    <ConsultationDialog
                      button={
                        <Button
                          variant="default"
                          size="sm"
                          className="w-full text-white bg-gradient-to-br from-purple-700 via-indigo-600 to-primary"
                          onClick={() => setIsOpen(false)}
                        >
                          {t("contact-button")}
                        </Button>
                      }
                    />
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </header>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1">
          {loading && (
            <div className="w-full h-[4px] relative overflow-hidden">
              <div className="absolute inset-0 h-full w-1/2 bg-gradient-to-tr from-pink-500 via-blue-500 to-red-600 opacity-30 animate-pulse-fade" />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
