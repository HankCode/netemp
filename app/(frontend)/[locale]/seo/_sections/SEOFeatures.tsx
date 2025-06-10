"use client";

import Container from "@/components/Container";
import HeadingKicker from "@/components/HeadingKicker";
import React from "react";
import { ai_features } from "@/lib/constants";

export default function SEOFeatures() {
  return (
    <Container className="relative lg:!pb-32" section>
      <div className="relative max-w-2xl mx-auto sm:text-center">
        <div className="relative z-10">
          <HeadingKicker>Features</HeadingKicker>
          <h1 className="relative max-w-7xl mx-auto text-center">
            Key Features of an{" "}
            <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
              AI-boosted SEO Strategy
            </span>
          </h1>
        </div>
        <div
          className="absolute inset-0 max-w-xs mx-auto h-44 blur-[118px]"
          style={{
            background:
              "linear-gradient(152.92deg, rgba(99, 102, 241, 0.2) 4.54%, rgba(79, 70, 229, 0.26) 34.2%, rgba(99, 102, 241, 0.1) 77.55%)",
          }}
        />
      </div>
      <div className="relative lg:mt-12 mt-10">
        <ul className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {ai_features.map((item, idx) => (
            <li
              key={idx}
              className="p-6 rounded-xl transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-800 hover:to-gray-800 hover:shadow-lg hover:scale-[1.02]"
            >
              <div className="text-primary border border-primary rounded-full p-4 w-fit">
                {item.icon}
              </div>
              <h4 className="text-lg xl:text-xl text-white font-medium tracking-tighter mt-5">
                {item.title}
              </h4>
              <p className="text-zinc-400 mt-2">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}
