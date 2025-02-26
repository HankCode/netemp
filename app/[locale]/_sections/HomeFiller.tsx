"use client";

import Container from "@/components/Container";
import HeadingKicker from "@/components/HeadingKicker";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import React from "react";
import { useTranslations } from "next-intl";

const HomeFiller: React.FC = (): JSX.Element => {
  const t = useTranslations("HomePage.filler");

  return (
    <section className="bg-gray-800 relative text-white py-36 order-0 transition-colors flex flex-col antialiased items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/70 to-transparent" />
        <img
          src="/img/bg_graph.jpg"
          alt={t("backgroundAlt")}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <Container className="z-20 relative text-center">
        <HeadingKicker>{t("heading-kicker")}</HeadingKicker>
        <div className="text-center relative max-w-5xl mx-auto scroll-m-20 text-4xl font-medium tracking-tighter xl:text-6xl sm:text-5xl !leading-[1.2]">
          {t("heading-part1")}
          <br className="hidden lg:block" /> {t("heading-part2")}{" "}
          <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
            {t("heading-highlight")}
          </span>
        </div>
        <Button
          size="lg"
          className="mt-10 text-white bg-gradient-to-br from-purple-700 via-indigo-600 to-primary"
        >
          {t("button-text")}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </Container>
    </section>
  );
};

export default HomeFiller;
