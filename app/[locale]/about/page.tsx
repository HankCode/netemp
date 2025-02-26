import Container from "@/components/Container";
import HeadingKicker from "@/components/HeadingKicker";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import React from "react";
import HomeTeam from "../_sections/HomeTeam";

const SEOHero = () => {
  return (
    <>
      <section className="bg-gradient-to-br min-h-screen from-gray-800 to-gray-900 text-white pt-40 md:pt-44 xl:pt-52 lg:pb-44 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-transparent z-20" />
        <div className="absolute inset-0 z-0">
          {/* <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 to-transparent z-10"></div> */}
        </div>
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute h-full w-full object-cover">
            <source src="/video/hero_bg_video.mp4" type="video/mp4" />
          </video>
        </div>
        <Container>
          <div className="lg:pt-12 relative z-20">
            <div className="flex flex-col space-y-20 md:space-y-32 lg:space-y-0 items-center lg:flex-row lg:justify-between lg:items-center">
              <div className="max-w-2xl lg:max-w-5xl">
                <HeadingKicker alignLg="left">About us</HeadingKicker>
                <div className="text-center lg:text-left relative text-[35px] md:text-[50px] xl:text-[60px] font-medium max-w-6xl leading-tight mx-auto">
                  <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
                    Driven by Purpose
                  </span>
                  <br />
                  Powered by People
                </div>
                {/* <div className="text-center lg:text-left relative text-[40px] xl:text-[55px] font-medium max-w-6xl leading-tight mx-auto">
                Boost Your Local Visibility
                <br className="hidden lg:block" />
                <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
                  {" "}
                  with AI-Driven SEO
                </span>{" "}
              </div> */}
                <p className="text-center lg:text-left max-w-md md:max-w-xl lg:max-w-auto mx-auto lg:ml-0 mt-4 text-lg text-gray-300">
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit. Tenetur illum quia dolor
                  quaerat cumque repudiandae.
                </p>
                <div className="mt-10 flex justify-center lg:justify-start items-center space-x-4">
                  <Button
                    size="lg"
                    className="bg-gradient-to-br from-purple-700 via-indigo-600 to-primary text-white"
                  >
                    Get Started
                  </Button>
                  <Button variant="outline" size="lg">
                    {/* <Calendar className="mr-1.5 !h-5 !w-5" /> */}
                    Learn more <ChevronDown className="pl-2 size-6" />
                  </Button>
                </div>
              </div>

              {/* <img
              src="/img/laptop_future.png"
              className="max-w-[350px] md:max-w-[400px] xl:max-w-[450px]"
              alt="Futuristic Laptop Upwards graph"
            /> */}
            </div>
          </div>
        </Container>
      </section>
      <HomeTeam />
    </>
  );
};

export default SEOHero;
