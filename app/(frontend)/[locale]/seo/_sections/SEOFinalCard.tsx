import Container from "@/components/Container";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import React from "react";

const SEOFinalCard = () => {
  return (
    <Container className="py-10 xl:pt-12 pb-32">
      <section className="rounded-3xl overflow-hidden group">
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 to-transparent" />
            {/* <div className="absolute inset-0 bg-gradient-to-tr from-black/5 via-black/60 to-transparent" /> */}
            <img
              src="/img/bg_core.jpg"
              alt="Mountain background"
              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="mx-auto max-w-7xl relative z-10">
            <div className="p-8 lg:p-12 xl:p-16 flex flex-col md:flex-row items-center space-y-10 md:space-y-0 justify-between">
              <div className="text-center md:text-left">
                <h1 className="relative max-w-7xl mx-auto text-center md:text-left">
                  Get an edge online with
                  <br className="hidden lg:block" />
                  <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
                    {" "}
                    Local AI-driven SEO
                  </span>{" "}
                </h1>
                <p className="mt-4 text-lg max-w-2xl text-zinc-300">
                  Search engines are evolving with AI-powered platforms like Google Gemini & Bing
                  Copilot. We ensure your business remains discoverable across 200+ platforms and is
                  featured in AI-driven recommendations.
                </p>
                <div className="flex flex-col items-center space-x-4 mt-10 md:flex-row space-y-4 md:space-y-0">
                  <Button
                    size="lg"
                    className="bg-gradient-to-br from-purple-700 via-indigo-600 to-primary text-white w-full md:w-fit"
                  >
                    Dominate Local & AI Search
                  </Button>
                  <Button size="lg" variant="outline" className="w-full md:w-fit">
                    <Calendar className="mr-2 h-4 w-4" />
                    Second CTA
                  </Button>
                </div>
              </div>
              {/* <div className="flex flex-col items-center space-y-4">
                <Button
                  size="lg"
                  className="bg-gradient-to-br from-purple-700 via-indigo-600 to-primary text-white"
                >
                  Dominate Local & AI Search
                </Button>
              </div> */}
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
};

export default SEOFinalCard;
