"use client";

import Container from "@/components/Container";
import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import HeadingKicker from "@/components/HeadingKicker";

const SEOProcess = () => {
  return (
    <section>
      <Container className="lg:py-20 py-10">
        <div className="mx-auto max-w-4xl">
          <div className="relative z-10 text-center mb-10">
            <HeadingKicker>Our Process</HeadingKicker>
            <h1 className="relative max-w-7xl mx-auto">
              The steps we take to ensure you get the
              <br />
              <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
                best results for your business
              </span>
            </h1>
          </div>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[28px] top-4 h-[calc(100%-32px)] w-px bg-gradient-to-b from-purple-500 to-blue-500" />

            <div className="space-y-10 lg:space-y-12">
              {[
                {
                  step: "1",
                  title: "Optimize Your Google Business Profile",
                  description: "Ensure accurate, engaging, and conversion-focused details",
                },
                {
                  step: "2",
                  title: "AI & Search Analysis",
                  description: "Identify how customers search on Google & AI-driven platforms",
                },
                {
                  step: "3",
                  title: "SEO & Content Optimization",
                  description: "Improve rankings with tailored strategies",
                },
                {
                  step: "4",
                  title: "AI & Answer Engine Optimization",
                  description: "Make AI assistants recognize and recommend your business",
                },
                {
                  step: "5",
                  title: "Link & Authority Building",
                  description: "Strengthen your online presence",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative flex gap-6"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-800/80 shadow-lg">
                    <span className="text-2xl">{item.step}</span>
                  </div>
                  <div className="flex-1">
                    <Card className="bg-gray-800/30 border-0 shadow-lg">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                        <p className="mt-2 text-sm text-gray-300">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SEOProcess;
