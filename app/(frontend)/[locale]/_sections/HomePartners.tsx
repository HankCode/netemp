"use client";

import React, { useEffect, useState } from "react";
import { InfiniteMovingLogos } from "@/components/ui/moving-cards";
import Container from "@/components/Container";
import { Users2 } from "lucide-react";

export function HomePartners() {
  return (
    <section
      className="relative py-16 overflow-hidden bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2)), url('./img/bg_mountain.jpg')`,
      }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-red-500/10 rounded-full blur-3xl" />
      </div>

      <Container className="relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600/10 to-purple-600/10 rounded-full px-4 py-2 mb-6">
            <Users2 className="w-4 h-4 text-indigo-600" />
            <span className="text-sm text-indigo-700 font-medium">Trusted Partnerships</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our{" "}
            <span className="font-semibold bg-gradient-to-r from-indigo-600 via-purple-600 to-red-600 inline-block text-transparent bg-clip-text">
              Trusted Partners
            </span>
          </h2>
        </div>

        {/* Partners Logo Section */}
        <div className="relative">
          {/* Gradient fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white/90 to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white/90 to-transparent z-10"></div>

          <InfiniteMovingLogos
            items={partnerLogos}
            direction="left"
            speed="normal"
            pauseOnHover={true}
          />
        </div>
      </Container>
    </section>
  );
}

const partnerLogos = [
  {
    imageUrl: "/img/partners/color-icon-apple-maps.png",
    altText: "Apple Maps Logo",
    name: "Apple Maps",
  },
  {
    imageUrl: "/img/partners/applepay.png",
    altText: "Apple Pay Logo",
    name: "Apple Pay",
  },
  {
    imageUrl: "/img/partners/color-icon-google.png",
    altText: "Google Logo",
    name: "Google",
  },
  {
    imageUrl: "/img/partners/color-icon-google-maps.png",
    altText: "Google Maps Logo",
    name: "Google Maps",
  },
  {
    imageUrl: "/img/partners/pngwing.com.png",
    altText: "Partner Logo",
    name: "Partner",
  },
  {
    imageUrl: "/img/partners/color-icon-yahoo.png",
    altText: "Yahoo Logo",
    name: "Yahoo",
  },
];
