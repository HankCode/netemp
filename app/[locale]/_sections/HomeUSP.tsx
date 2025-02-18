"use client";

import Container from "@/components/Container";
import { Archive, ArrowRight, ChevronRight } from "lucide-react";
import Image from "next/image";
import ButtonGrid from "./_components/button-grid";
import ConsultationDialog from "@/components/consultation-dialog";
import { Button } from "@/components/ui/button";
import { AnimatedGradientText } from "@/components/animated-gradient";
import { cn } from "@/lib/utils";
import { BackgroundGradient } from "@/components/ui/background-gradient";

const TypeBadge = ({ title, color }: { title: string; color: string }) => {
  return (
    <span className={`${color} rounded-full inline-block text-xs py-0.5 px-1.5`}>{title}</span>
  );
};

const ServiceCard = ({
  title,
  subTitle,
  categories,
  imageUrl,
}: {
  title: string;
  subTitle: string;
  categories: string[];
  imageUrl: string;
}) => {
  return (
    <div className="relative overflow-hidden rounded-lg shadow-lg h-[600px] group">
      <Image
        src={imageUrl || "/placeholder.svg"}
        alt={title}
        width={400}
        height={400}
        className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#020305] via-transparent to-transparent group-hover:from-purple-600 transition-all duration-1000 ease-out" />

      <div className="absolute inset-x-0 bottom-0 p-6 space-y-6">
        <div className="space-y-2">
          <h3>{title}</h3>
          <p className="text-sm text-gray-300">{subTitle}</p>
          <div className="flex flex-wrap gap-1">
            {categories.map((category, index) => (
              <span
                key={index}
                className="inline-block px-2 py-0.5 text-xs text-white bg-zinc-600 bg-opacity-50 rounded-full"
              >
                {category}
              </span>
            ))}
          </div>
        </div>
        <button className="text-white text-sm font-medium flex items-center space-x-1 group-hover:text-primary transition-colors duration-300">
          <span>Read More</span>
          <ArrowRight className="w-0 h-4 transition-all duration-300 group-hover:w-4 overflow-hidden" />
        </button>
      </div>
    </div>
  );
};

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
      <p className="text-base sm:text-xl text-black mt-4 mb-2 dark:text-neutral-200">{title}</p>
      <p className="text-sm text-neutral-600 dark:text-neutral-400">{description}</p>
      <button className="rounded-full pl-4 pr-1 py-1 text-white flex items-center space-x-1 bg-black mt-4 text-xs font-bold dark:bg-zinc-800">
        <span>Buy now </span>
        <span className="bg-zinc-700 rounded-full text-[0.6rem] px-2 py-0 text-white">
          ${price}
        </span>
      </button>
    </BackgroundGradient>
  );
};

export const HomeFeatures = () => {
  const products: Product[] = [
    {
      imageSrc: "/img/jordans.webp",
      title: "Air Jordan 4 Retro Reimagined",
      description:
        "The Air Jordan 4 Retro Reimagined Bred will release on Saturday, February 17, 2024. Your best opportunity to get these right now is by entering raffles and waiting for the official releases.",
      price: "100",
    },
    {
      imageSrc: "/img/jordans.webp",
      title: "Air Jordan 4 Retro Reimagined",
      description:
        "The Air Jordan 4 Retro Reimagined Bred will release on Saturday, February 17, 2024. Your best opportunity to get these right now is by entering raffles and waiting for the official releases.",
      price: "100",
    },
    // {
    //   imageSrc: "/img/jordans.webp",
    //   title: "Air Jordan 4 Retro Reimagined",
    //   description:
    //     "The Air Jordan 4 Retro Reimagined Bred will release on Saturday, February 17, 2024. Your best opportunity to get these right now is by entering raffles and waiting for the official releases.",
    //   price: "100",
    // },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {products.map((product, index) => (
        <ProductCard key={index} {...product} />
      ))}
    </div>
  );
};

export const USPStorylineSection = () => {
  return (
    <section>
      <Container section className="space-y-8 text-white">
        <div className="text-center">
          <div className="z-10 flex items-center justify-center mb-2">
            <AnimatedGradientText>
              <span
                className={cn(
                  `inline animate-gradient bg-gradient-to-r from-[#ffaa40] via-[#9c40ff] to-[#ffaa40] bg-[length:var(--bg-size)_100%] bg-clip-text text-transparent`
                )}
              >
                Our Services
              </span>
              <ChevronRight className="ml-1 size-3 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5" />
            </AnimatedGradientText>
          </div>
          <h1 className="relative max-w-6xl mx-auto">
            Most agencies build websites.
            <br /> We build{" "}
            <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
              digital growth systems
            </span>
            .
          </h1>
        </div>
        <HomeFeatures />
      </Container>
    </section>
  );
};

export default USPStorylineSection;
