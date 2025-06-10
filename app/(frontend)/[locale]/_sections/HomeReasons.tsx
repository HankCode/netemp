"use client";

import React from "react";
import { motion } from "framer-motion";
import { LampContainer } from "@/components/ui/lamp";
import HeadingKicker from "@/components/HeadingKicker";
import Container from "@/components/Container";

export function HomeReasons() {
  return (
    <Container section className="bg-[#141823]">
      <LampContainer>
        <motion.h1
          initial={{ opacity: 0.5, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="bg-gradient-to-br from-slate-200 to-slate-600 py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl"
        >
          Reasons <br /> to choose us
        </motion.h1>
      </LampContainer>
    </Container>
  );
}
