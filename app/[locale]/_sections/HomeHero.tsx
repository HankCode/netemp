"use client";

import ConsultationDialog from "@/components/consultation-dialog";
import Container from "@/components/Container";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { useState } from "react";
import BadgeButton from "./_components/badge-button";
import { FlipWords } from "./_components/hero-flip-words";

export default function HomeHero() {
  const [isHovered, setIsHovered] = useState(false);

  const scrollToNextSection = () => {
    const nextSection = document.getElementById("about");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const t = useTranslations("HomePage");
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video autoPlay muted loop playsInline className="absolute h-full w-full object-cover">
          <source src="/video/header_4_v.webm" type="video/mp4" />
        </video>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/80" />

      {/* Content */}
      <Container className="relative z-40 text-white text-center pt-40 md:pt-56 xl:pt-64 pb-40">
        {/* <BadgeButton /> */}
        <div className="relative text-[40px] md:text-[60px] xl:text-[74px] font-medium max-w-6xl leading-tight mx-auto">
          {t("hero.mainHeading-1")}
          <br />
          <div className="bg-gradient-to-r from-primary via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
            {t("hero.mainHeading-2")}
            {/* <br />
            <FlipWords /> */}
          </div>
        </div>
        <p className="xl:mb-10 mt-6 mb-8 xl:mt-8 max-w-[652px] mx-auto text-zinc-200 leading-relaxed text-lg md:text-[20px] xl:text-[22px]">
          {t("hero.subHeading")}
        </p>
        <motion.button
          className="group flex flex-col items-center cursor-pointer mx-auto"
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          onClick={scrollToNextSection}
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <span className="sr-only">Scroll to next section</span>
          <motion.div
            animate={{
              y: [0, 10, 0],
              transition: {
                duration: isHovered ? 0.5 : 1.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              },
            }}
          >
            <ChevronDown className="text-primary w-16 h-16 xl:h-24 xl:w-24" />
          </motion.div>
          {/* <span className="text-sm mt-2 transition-colors">Infinity</span> */}
        </motion.button>
        {/* <ConsultationDialog button={<Button size="lg">Start journey</Button>} /> */}
      </Container>
    </div>
  );
}
