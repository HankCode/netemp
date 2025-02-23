import Container from "@/components/Container";
import HeadingKicker from "@/components/HeadingKicker";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import React from "react";

const SEOHero = () => {
  return (
    <section className="bg-gradient-to-br from-gray-800 to-gray-900 text-white pt-32 md:pt-44 xl:pt-52 lg:pb-44 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        {/* <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 to-transparent z-10"></div> */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-transparent" />
        <img
          // src="/img/bg_graph.jpg"
          src="/img/bg_graph.jpg"
          alt="Mountain background"
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <Container>
        <div className="lg:pt-12 relative z-20">
          <div className="flex flex-col space-y-20 lg:space-y-0 items-center lg:flex-row lg:justify-between lg:items-center lg:space-x-0">
            <div className="max-w-2xl lg:max-w-5xl">
              <div className="text-center lg:text-left relative text-[40px] xl:text-[55px] font-medium max-w-6xl leading-tight mx-auto">
                Boost Your Local Visibility
                <br className="hidden lg:block" />
                <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
                  {" "}
                  with AI-Driven SEO
                </span>{" "}
              </div>
              <p className="text-center lg:text-left max-w-2xl lg:max-w-auto mx-auto lg:ml-0 mt-4 text-lg lg:text-xl text-gray-300">
                Make your business the top choice when customers search for your services. Our Local
                SEO strategies optimize your Google Business Profile, increasing visibility on
                Google Search & Maps.
              </p>
              <div className="mt-10 flex justify-center lg:justify-start items-center space-x-4">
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
                  Learn more <ChevronDown className="pl-2 size-6" />
                </Button>
              </div>
            </div>

            {/* <img
              src="/img/laptop_future.png"
              className="max-w-[350px] xl:max-w-[450px]"
              alt="Futuristic Laptop Upwards graph"
            /> */}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SEOHero;
