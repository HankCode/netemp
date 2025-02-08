"use client";

import ConsultationDialog from "@/components/consultation-dialog";
import Container from "@/components/Container";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { useState } from "react";
import BadgeButton from "./_components/badge-button";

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
          <source src="/video/hero_bg_video.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/80" />

      {/* Content */}
      <Container className="relative z-40 text-white text-center pt-48 xl:pt-60 pb-40">
        <BadgeButton />
        <div className="relative text-[70px] font-medium max-w-6xl leading-tight mx-auto">
          {t("hero.mainHeading-1")}
          <br />
          <div className="bg-gradient-to-r from-primary via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
            {t("hero.mainHeading-2")}
          </div>
        </div>
        <p className="mb-10 mt-8 max-w-[625px] mx-auto text-zinc-200 leading-relaxed text-lg xl:text-[22px]">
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
            <ChevronDown size={100} className="text-primary" />
          </motion.div>
          {/* <span className="text-sm mt-2 transition-colors">Infinity</span> */}
        </motion.button>
        {/* <ConsultationDialog button={<Button size="lg">Start journey</Button>} /> */}
      </Container>
    </div>
  );
}
