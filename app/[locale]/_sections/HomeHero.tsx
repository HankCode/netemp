"use client";

import { motion } from "framer-motion";
import Container from "@/components/Container";
import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import ConsultationDialog from "@/components/consultation-dialog";
import { useTranslations } from "next-intl";
import { Highlight } from "@/components/ui/hero-highlight";
import { RainbowButton } from "@/components/ui/rainbow-button";
import { HeroKicker } from "./_components/HeroKicker";

export default function HomeHero() {
  const t = useTranslations("ConsultUs");
  return (
    <Container section>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 px-4 max-w-6xl mx-auto flex flex-col space-y-10"
      >
        <div className="space-y-3.5 flex flex-col">
          <div>
            {/* <HeroKicker /> */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl md:text-6xl xl:text-7xl font-normal mb-5 text-gray-800 dark:text-white transition-colors duration-300 xl:leading-[1.2]"
            >
              Get{" "}
              {/* <span className="font-medium bg-gradient-to-r from-purple-300 via-blue-500 to-indigo-300 inline-block text-transparent bg-clip-text"> */}
              <span className="font-medium text-zinc-400">an edge</span> over your competition today
              {/* <Highlight className="text-black dark:text-white">digital horizons</Highlight> */}
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg md:text-2xl mx-auto font-sans text-muted-foreground dark:text-zinc-400"
          >
            Empower your digital presence through
            <br /> proven methods and cutting-edge AI technology.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          {/* <RainbowButton>
            <Calendar className="mr-2 !h-5 !w-5" />
            {t("button")}
          </RainbowButton> */}
          <ConsultationDialog
            button={
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-700 to-primary hover:from-blue-600 hover:to-primary text-white font-semibold px-6 shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50"
              >
                <Calendar className="mr-1.5 !h-5 !w-5" />
                {t("button")}
              </Button>
              // <>
              //   <RainbowButton>
              //     <Calendar className="mr-2 !h-5 !w-5" />
              //     {t("button")}
              //   </RainbowButton>
              // </>
            }
          />
        </motion.div>
      </motion.div>
    </Container>
  );
}
