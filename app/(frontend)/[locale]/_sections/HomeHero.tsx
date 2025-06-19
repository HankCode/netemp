"use client";

import Container from "@/components/Container";
import { Calendar, ChevronDown, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function HomeHero() {
  const [isOpen, setIsOpen] = useState(false);

  const t = useTranslations("HomePage");

  return (
    <div className="relative min-h-screen overflow-hidden [&:has(video)]:dark:bg-transparent">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video autoPlay muted loop playsInline className="absolute h-full w-full object-cover">
          <source src="/video/hero_bg_video.mp4" type="video/mp4" />
        </video>
      </div>
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/40" />
      {/* Content */}
      <Container className="relative z-40 text-white text-center pt-32 md:pt-56 xl:pt-64 pb-40">
        <div className="relative text-[44px] md:text-[60px] xl:text-[65px] font-medium max-w-6xl leading-tight mx-auto">
          {t("hero.mainHeading-1")}
          <br />
          <div className="bg-gradient-to-r from-primary via-purple-300 to-red-400 font-semibold inline-block text-transparent bg-clip-text">
            {t("hero.mainHeading-2")}
          </div>
        </div>
        <p className="xl:mb-10 mt-6 mb-8 xl:mt-8 max-w-[652px] mx-auto text-zinc-200 leading-relaxed text-lg md:text-[20px] xl:text-[22px]">
          {t("hero.subHeading")}
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
          <Button
            variant="default"
            size="lg"
            className="w-full sm:w-auto px-8 py-3 text-white bg-gradient-to-br from-purple-700 via-indigo-600 to-primary transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
            onClick={() => setIsOpen(false)}
          >
            <Calendar className="mr-2 h-5 w-5" />
            {t("hero.cta-button")}
          </Button>

          <Button variant="outline2" size="lg" className="w-full sm:w-auto px-8 py-3">
            <ChevronDown className="mr-2 h-5 w-5" />
            {t("hero.cta-button-2")}
          </Button>
        </div>
      </Container>
    </div>
  );
}
