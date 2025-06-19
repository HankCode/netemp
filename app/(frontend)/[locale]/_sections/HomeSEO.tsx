"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import Container from "@/components/Container";
import HeadingKicker from "@/components/HeadingKicker";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import Image from "next/image";
import { StarHalfIcon, StarIcon } from "lucide-react";
import { ShineBorder } from "@/components/ui/shine-border";
import HomeFeatures from "./HomeFeatures";

interface Product {
  imageSrc: string;
  title: string;
  description: string;
  price: string;
}

{
  /* <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

              <Card className="bg-gray-800/30 border-0 shadow-lg">
                <CardContent className="p-6">
                  <TrendingUp className="h-12 w-12 text-purple-500" />
                  <h3 className="mt-4 text-xl font-semibold text-white">More Traffic & Leads</h3>
                  <p className="mt-2 text-gray-300">Appear in searches when customers need you</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-800/30 border-0 shadow-lg">
                <CardContent className="p-6">
                  <Users className="h-12 w-12 text-blue-500" />
                  <h3 className="mt-4 text-xl font-semibold text-white">Outrank Competitors</h3>
                  <p className="mt-2 text-gray-300">Secure top spots before they do</p>
                </CardContent>
              </Card>
            </div> */
}

export default function HomeSEO() {
  const products: Product[] = [
    {
      imageSrc: "/img/jordans.webp",
      title: "AI integration",
      description:
        "AI tools like Google Gemini and Bing Copilot help SEO by analyzing search trends and optimizing content to match what users are looking for.",
      price: "100",
    },
    {
      imageSrc: "/img/jordans.webp",
      title: "Team of Experts",
      description:
        "The company introduces its team of SEO experts, photographers, content creators and account managers, showcasing a diverse skill set.",
      price: "100",
    },
    {
      imageSrc: "/img/jordans.webp",
      title: "Google Optimization",
      description:
        "We focus on optimizing your Google Search and Maps presence, especially by improving Google My Business profiles for better rankings and visibility.",
      price: "100",
    },
  ];
  return (
    <>
      {/* Hero Section */}
      <section className=" bg-gradient-to-br from-gray-800 to-gray-900 text-white pt-40 md:pt-52 xl:pt-60 pb-36">
        <Container>
          <div className="lg:pt-12">
            <div className="flex flex-col space-y-20 items-center lg:flex-row lg:space-y-0 lg:justify-between lg:items-center lg:space-x-28">
              <div className="max-w-2xl">
                <HeadingKicker alignLg="left" alignSm="center">
                  Services - Local SEO
                </HeadingKicker>
                <h1 className="relative max-w-4xl mx-auto">
                  Boost Your Local Visibility
                  <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
                    {" "}
                    with AI-Driven SEO
                  </span>{" "}
                </h1>
                <p className="mt-6 text-base text-gray-300">
                  Make your business the top choice when customers search for your services. Our
                  Local SEO strategies optimize your Google Business Profile, increasing visibility
                  on Google Search & Maps—so your business stands out.
                </p>
                <div className="mt-10 flex items-center space-x-4">
                  <Button
                    size="lg"
                    className="bg-gradient-to-br from-purple-700 via-indigo-600 to-primary text-white"
                  >
                    Get Started
                  </Button>
                  <Button
                    variant="ghost"
                    size="lg"
                    className="border-[1px] border-primary !hover:border-white !hover:bg-transparent !hover:text-white"
                  >
                    {/* <Calendar className="mr-1.5 !h-5 !w-5" /> */}
                    Learn more
                  </Button>
                </div>
              </div>

              <img
                src="/img/laptop_future.png"
                className="max-w-[350px] xl:max-w-[450px]"
                alt="Futuristic Laptop Upwards graph"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Benefits Section */}
      {/* <section className="py-16">
        <Container>
          <h2 className="text-center mb-12">The benefits of AI-powered SEO</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:max-w-full mx-auto max-w-sm">
            {products.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
        </Container>
      </section> */}
      <HomeFeatures />

      {/* Process Section */}
      <section>
        <Container section>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center mb-16">This is our process to getting found</h2>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-[28px] top-4 h-[calc(100%-32px)] w-px bg-gradient-to-b from-purple-500 to-blue-500" />

              <div className="space-y-12">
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

      {/* AI-Driven Search Section */}
      {/* <ShineBorder
          color={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
          className="px-4 py-16 sm:px-6 lg:px-8 relative overflow-hidden rounded-2xl"
        > */}
      {/* <ShineBorder
          className="rounded-3xl"
          color={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
          borderWidth={4}
          borderRadius={20}
        > */}

      {/* Final-Card Section */}
      <Container section>
        <section className="rounded-3xl overflow-hidden group">
          <div className="relative overflow-hidden">
            <div className="absolute inset-0 z-0">
              {/* <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 to-transparent z-10"></div> */}
              <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 to-transparent" />
              <img
                src="/img/bg_graph.jpg"
                alt="Mountain background"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="mx-auto max-w-7xl relative z-10">
              <div className="p-8 lg:p-12">
                <div className="grid gap-8 lg:grid-cols-2">
                  <div>
                    <h1 className="relative max-w-4xl mx-auto">
                      Stay ahead with{" "}
                      <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
                        {" "}
                        AI-driven SEO
                      </span>{" "}
                    </h1>
                    <p className="mt-4 text-base text-gray-300">
                      Search engines are evolving with AI-powered platforms like Google Gemini &
                      Bing Copilot. We ensure your business remains discoverable across 200+
                      platforms and is featured in AI-driven recommendations.
                    </p>
                    <Button
                      size="lg"
                      className="mt-8 bg-gradient-to-br from-purple-700 via-indigo-600 to-primary text-white"
                    >
                      Dominate Local & AI Search
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Container>
    </>
  );
}

const ProductCard = ({ imageSrc, title, description, price }: Product) => {
  return (
    <BackgroundGradient className="rounded-[20px] p-4 sm:p-8  border-0 transition-colors bg-gradient-to-br from-gray-800 to-gray-900 h-full">
      {/* <Image src={imageSrc} alt={title} height={400} width={400} className="object-contain" /> */}

      <div>
        <StarIcon className="size-10 text-primary" />
      </div>

      <p className="text-base sm:text-xl text-black mt-4 mb-2 dark:text-zinc-200">{title}</p>
      <p className="text-sm text-zinc-200-600 dark:text-zinc-400">{description}</p>
      {/* <button className="rounded-full pl-4 pr-1 py-1 text-white flex items-center space-x-1 bg-black mt-4 text-xs font-bold dark:bg-zinc-800">
        <span>Buy now </span>
        <span className="bg-zinc-700 rounded-full text-[0.6rem] px-2 py-0 text-white">
          ${price}
        </span>
      </button> */}
    </BackgroundGradient>
  );
};
