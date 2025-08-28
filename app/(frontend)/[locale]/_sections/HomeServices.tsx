"use client";

import React from "react";
import { ArrowRight, Settings } from "lucide-react";
import Container from "@/components/Container";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import Image from "next/image";
import HeadingKicker from "@/components/HeadingKicker";
import { service_items } from "@/lib/constants";
import Link from "next/link";

interface ServiceItem {
  href: string;
  label: string;
  desc: string;
  image: string;
  active: boolean;
}

const ServiceCard = ({ service }: { service: ServiceItem }) => {
  return (
    <Link href={service.href} className="block group max-w-sm mx-auto relative overflow-hidden">
      <BackgroundGradient
        className="rounded-[22px] p-4 sm:p-10 bg-white dark:bg-zinc-900 h-full flex flex-col"
        containerClassName="flex-1 h-full"
      >
        <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
          <Image
            // src={service.image}
            src="/img/laptop.png"
            alt={service.label}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <h3 className="text-base sm:text-xl text-black mt-4 mb-2 dark:text-zinc-200 font-medium tracking-tighter">
          {service.label}
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4 flex-grow">
          {service.desc}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Learn More</span>
          <ArrowRight className="w-4 h-4 text-zinc-600 dark:text-zinc-400 group-hover:translate-x-1 transition-transform duration-300" />
        </div>
      </BackgroundGradient>
    </Link>
  );
};

export default function HomeServices() {
  return (
    <section className="relative overflow-hidden bg-primary">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image src="/img/bg_mountain.jpg" alt="Mountain Background" fill className="object-cover" />
        {/* <div className="absolute inset-0 bg-zinc-900 opacity-70" /> */}
      </div>

      {/* Content */}
      <Container section>
        <main className="relative z-10 text-white">
          <HeadingKicker>Our Services</HeadingKicker>
          <h1 className="relative max-w-6xl mx-auto text-center mb-10 lg:mb-16">
            Most agencies build websites.
            <br /> We build{" "}
            <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
              digital growth systems
            </span>
            .
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {service_items
              .filter((service) => service.active)
              .map((service, index) => (
                <ServiceCard key={index} service={service} />
              ))}
          </div>
        </main>
      </Container>
    </section>
  );
}
