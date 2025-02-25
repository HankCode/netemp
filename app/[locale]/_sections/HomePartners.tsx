"use client";

import React, { useEffect, useState } from "react";
import { InfiniteMovingLogos } from "@/components/ui/moving-cards";
import HeadingKicker from "@/components/HeadingKicker";

export function HomePartners() {
  return (
    <div className="py-16 order-0 transition-colors flex flex-col antialiased items-center justify-center relative overflow-hidden">
      {/* <div className="py-16 order-0 transition-colors bg-gradient-to-br from-gray-800 to-gray-900d flex flex-col antialiased items-center justify-center relative overflow-hidden"> */}
      {/* <h1 className="relative max-w-7xl mx-auto text-center mb-10">
        Our{" "}
        <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
          trusted partners
        </span>
      </h1> */}
      {/* <HeadingKicker className="mb-8">Our Trusted Partners</HeadingKicker> */}
      <InfiniteMovingLogos
        items={partnerLogos}
        direction="left"
        speed="normal"
        pauseOnHover={true}
      />
    </div>
  );
}

const partnerLogos = [
  {
    imageUrl: "/img/partners/color-icon-apple-maps.png",
    altText: "Google Maps Logo",
    name: "Partner 1",
  },
  {
    imageUrl: "/img/partners/applepay.png",
    altText: "Apple Maps Logo",
    name: "Partner 2",
  },
  {
    imageUrl: "/img/partners/color-icon-google.png",
    altText: "Apple Maps Logo",
    name: "Partner 2",
  },
  {
    imageUrl: "/img/partners/color-icon-google-maps.png",
    altText: "Apple Maps Logo",
    name: "Partner 2",
  },
  {
    imageUrl: "/img/partners/pngwing.com.png",
    altText: "Apple Maps Logo",
    name: "Partner 2",
  },
  {
    imageUrl: "/img/partners/color-icon-yahoo.png",
    altText: "Apple Maps Logo",
    name: "Partner 2",
  },
];
