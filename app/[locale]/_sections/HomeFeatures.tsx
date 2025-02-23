"use client";

import Container from "@/components/Container";
import HeadingKicker from "@/components/HeadingKicker";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import Image from "next/image";
import React from "react";

export default function HomeFeatures() {
  return (
    <Container className="relative lg:!pb-32" section>
      <div className="relative max-w-2xl mx-auto text-center">
        <div className="relative z-10">
          <HeadingKicker>Why choose us</HeadingKicker>
          <h1 className="relative max-w-7xl mx-auto">
            Working with us comes with <br className="hidden lg:block" />
            <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
              amazing benefits
            </span>
            .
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
      <div className="relative mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {products.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
      </div>
    </Container>
  );
}

const ProductCard = ({ imageSrc, title, description, price }: Product) => {
  return (
    <div className="max-w-sm mx-auto md:max-w-full">
      <BackgroundGradient className="rounded-[22px] p-6 md:p-8 lg:p-10 h-full w-full bg-gradient-to-br from-gray-800 to-gray-900 pb-8">
        <Image src={imageSrc} alt={title} height={400} width={400} className="object-contain" />
        <p className="text-base sm:text-xl mt-4 mb-2 text-zinc-100">{title}</p>
        <p className="text-sm text-zinc-400">{description}</p>
        {/* <button className="rounded-full pl-4 pr-1 py-1 text-white flex items-center space-x-1 bg-black mt-4 text-xs font-bold dark:bg-zinc-800">
        <span>Buy now </span>
        <span className="bg-zinc-700 rounded-full text-[0.6rem] px-2 py-0 text-white">
          ${price}
        </span>
      </button> */}
      </BackgroundGradient>
    </div>
  );
};

const products: Product[] = [
  {
    imageSrc: "/img/jordans.webp",
    title: "All-inclusivity",
    description:
      "The Air Jordan 4 Retro Reimagined Bred will release on Saturday, February 17, 2024. Your best opportunity to get.",
    price: "100",
  },
  {
    imageSrc: "/img/jordans.webp",
    title: "Professionalism",
    description:
      "The Air Jordan 4 Retro Reimagined Bred will release on Saturday, February 17, 2024. Your best opportunity to get.",
    price: "100",
  },
  {
    imageSrc: "/img/jordans.webp",
    title: "Free support",
    description:
      "The Air Jordan 4 Retro Reimagined Bred will release on Saturday, February 17, 2024. Your best opportunity to get.",
    price: "100",
  },
];
interface Product {
  imageSrc: string;
  title: string;
  description: string;
  price: string;
}
