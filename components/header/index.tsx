"use client";

import React, { useState, useEffect } from "react";
import { LanguageSwitcher } from "../LanguageSwitcher";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import ConsultationDialog from "../consultation-dialog";
import { useTranslations } from "next-intl";
import { Menu as MenuIcon } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { NavLink } from "./navlink";
import { service_items } from "@/lib/constants";
import { HoveredLink, Menu, MenuItem, ProductItem } from "@/components/ui/navbar-menu";
import { type Service_Item } from "@/lib/constants";

const Header = () => {
  const t = useTranslations("Common");
  const [loading, setLoading] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
        <div className="mx-auto w-full md:px-16 sm:px-6 px-4">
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
              <div className="flex items-center space-x-2">
                {/* DropDown NavLink */}
                <Menu setActive={setActive}>
                  <MenuItem setActive={setActive} active={active} item="Our Services">
                    <div className="text-sm grid gap-10 p-4">
                      {service_items.map((item: Service_Item, i) => (
                        <ProductItem
                          key={i}
                          title={item.label}
                          href={item.href}
                          image="https://assets.aceternity.com/demos/algochurn.webp"
                          desc={item.desc}
                        />
                      ))}
                    </div>
                  </MenuItem>
                </Menu>

                {/* Other NavLinks */}
                <div className="flex items-center space-x-0 px-3">
                  <NavLink href="/hire" onClick={() => setIsOpen(false)}>
                    We are hiring
                  </NavLink>
                </div>
              </div>

              <div className="flex items-center space-x-2">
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
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden flex items-center space-x-4">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-white !hover:bg-black/10">
                    <MenuIcon className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] bg-[#020305]/95 border-gray-800">
                  <div className="flex flex-col space-y-3 mt-10 text-center">
                    <div className="flex flex-col space-y-3">
                      <div className="font-medium text-base">Link 1</div>
                      <div className="font-medium text-base">Link 2</div>
                      <div className="font-medium text-base">Our Services</div>
                      <div className="flex flex-col space-y-3 mt-6 ml-2">
                        {service_items.map((item) => (
                          <NavLink
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                          >
                            {item.label}
                          </NavLink>
                        ))}
                      </div>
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
      </div>
    </header>
  );
};

export default Header;
