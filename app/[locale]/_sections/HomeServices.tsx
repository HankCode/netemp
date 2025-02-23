"use client";

import React from "react";
import { Briefcase, Users, Bot } from "lucide-react";
import Container from "@/components/Container";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import Image from "next/image";
import HeadingKicker from "@/components/HeadingKicker";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  description?: string;
}

interface Product {
  imageSrc: string;
  title: string;
  description: string;
  price: string;
}

const ProductCard = ({ imageSrc, title, description, price }: Product) => {
  return (
    <BackgroundGradient className="rounded-[22px] max-w-sm p-4 sm:p-10 bg-white dark:bg-zinc-900">
      <Image src={imageSrc} alt={title} height={400} width={400} className="object-contain" />
      <p className="text-base sm:text-xl text-black mt-4 mb-2 dark:text-zinc-200">{title}</p>
      <p className="text-sm text-zinc-200-600 dark:text-zinc-200-400">{description}</p>
      {/* <button className="rounded-full pl-4 pr-1 py-1 text-white flex items-center space-x-1 bg-black mt-4 text-xs font-bold dark:bg-zinc-800">
        <span>Buy now </span>
        <span className="bg-zinc-700 rounded-full text-[0.6rem] px-2 py-0 text-white">
          ${price}
        </span>
      </button> */}
    </BackgroundGradient>
  );
};

const products: Product[] = [
  {
    imageSrc: "/img/jordans.webp",
    title: "Air Jordan 4 Retro Reimagined",
    description:
      "The Air Jordan 4 Retro Reimagined Bred will release on Saturday, February 17, 2024. Your best opportunity to get.",
    price: "100",
  },
  {
    imageSrc: "/img/jordans.webp",
    title: "Air Jordan 4 Retro Reimagined",
    description:
      "The Air Jordan 4 Retro Reimagined Bred will release on Saturday, February 17, 2024. Your best opportunity to get.",
    price: "100",
  },
  // {
  //   imageSrc: "/img/jordans.webp",
  //   title: "Air Jordan 4 Retro Reimagined",
  //   description:
  //     "The Air Jordan 4 Retro Reimagined Bred will release on Saturday, February 17, 2024. Your best opportunity to get.",
  //   price: "100",
  // },
];

function ServiceCard({ icon, title, description, subtitle }: ServiceCardProps) {
  return (
    <div className="bg-zinc-800/80 p-6 rounded-lg backdrop-blur-sm">
      <div className="mb-4 text-white">{icon}</div>
      <h2 className="text-xl font-bold mb-2 text-white">{title}</h2>
      {subtitle && <h3 className="text-lg mb-2 text-white/80">{subtitle}</h3>}
      <p className="text-white/70">{description}</p>
    </div>
  );
}

export default function HomeServices() {
  const products: Product[] = [
    {
      imageSrc: "/img/jordans.webp",
      title: "Feature 1",
      description:
        "The Air Jordan 4 Retro Reimagined Bred will release on Saturday, February 17, 2024. Your best opportunity to get.",
      price: "100",
    },
    {
      imageSrc: "/img/jordans.webp",
      title: "Feature 2",
      description:
        "The Air Jordan 4 Retro Reimagined Bred will release on Saturday, February 17, 2024. Your best opportunity to get.",
      price: "100",
    },
    {
      imageSrc: "/img/jordans.webp",
      title: "Feature 3",
      description:
        "The Air Jordan 4 Retro Reimagined Bred will release on Saturday, February 17, 2024. Your best opportunity to get.",
      price: "100",
    },
  ];
  return (
    <section className="relative overflow-hidden bg-primary">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image src="/img/bg_mountain.jpg" alt="Mountain Background" fill className="object-cover" />
        <div className="absolute inset-0 bg-zinc-900 opacity-10" />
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {products.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
        </main>
      </Container>
    </section>
  );
}
