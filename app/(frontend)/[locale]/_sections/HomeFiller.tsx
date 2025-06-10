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
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f151c] via-[#0f151c]/80 to-transparent" />
        <img
          src="/img/bg_graph.jpg"
          alt={t("backgroundAlt")}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <Container className="z-20 relative text-center">
        <div className="text-center">
          <HeadingKicker>{t("heading-kicker")}</HeadingKicker>
          <h1 className="relative max-w-6xl mx-auto">
            {t("heading-part1")}
            <br className="hidden lg:block" /> {t("heading-part2")}{" "}
            <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
              {t("heading-highlight")}
            </span>
          </h1>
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
