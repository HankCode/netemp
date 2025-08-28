"use client";

import Container from "@/components/Container";
import HeadingKicker from "@/components/HeadingKicker";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  TrendingUp,
  Users,
  Zap,
  Target,
  BarChart3,
  Calendar,
  Check,
} from "lucide-react";
import { useState, useEffect } from "react";
import React from "react";

export default function HomeLeadGrowth() {
  const [activeService, setActiveService] = useState(0);
  const [leadCount, setLeadCount] = useState(100);

  const services = [
    {
      icon: <Target className="w-6 h-6" />,
      name: "Strategic Consulting",
      multiplier: 1.5,
      color: "from-indigo-400 to-purple-400",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      name: "Digital Marketing",
      multiplier: 2.2,
      color: "from-purple-400 to-red-400",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      name: "SEO & Optimization",
      multiplier: 1.8,
      color: "from-indigo-400 to-purple-300",
    },
    {
      icon: <Users className="w-6 h-6" />,
      name: "Web Design & UX",
      multiplier: 2.5,
      color: "from-purple-300 to-red-400",
    },
  ];

  const totalMultiplier = services.reduce((acc, service, index) => {
    return index <= activeService ? acc * service.multiplier : acc;
  }, 1);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService((prev) => (prev + 1) % (services.length + 1));
    }, 2000);

    return () => clearInterval(interval);
  }, [services.length]);

  useEffect(() => {
    setLeadCount(Math.round(100 * totalMultiplier));
  }, [totalMultiplier]);

  return (
    <Container className="relative lg:!pb-48" section>
      <div className="text-center">
        <HeadingKicker>Exponential Growth</HeadingKicker>
        <h1 className="relative max-w-4xl mx-auto">
          Watch Your{" "}
          <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
            Leads Multiply
          </span>
        </h1>
        <p className="text-zinc-400 mt-6 max-w-3xl mx-auto text-lg">
          See the compound effect when you combine all our services. Each service amplifies the
          others, creating exponential lead growth.
        </p>
      </div>

      {/* Visual Growth Demonstration */}
      <div className="relative lg:mt-12 mt-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Services Stack */}
          <div className="space-y-4">
            {/* <div className="text-center lg:text-left mb-8">
              <h3 className="text-2xl font-medium tracking-tighter text-white mb-2">
                Our Services Working Together
              </h3>
              <p className="text-zinc-400">
                Each service builds upon the last, multiplying your results
              </p>
            </div> */}

            {services.map((service, index) => (
              <div
                key={index}
                className={`relative p-6 rounded-xl transition-all duration-500 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-800 hover:to-gray-800 hover:shadow-lg hover:scale-[1.02] ${
                  index <= activeService ? "ring-1 ring-white/10 shadow-lg" : "opacity-70"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-fit relative ${
                      index <= activeService ? "opacity-100" : "opacity-50"
                    }`}
                  >
                    {index <= activeService ? (
                      <div className="bg-primary rounded-full p-2 flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    ) : (
                      <div className="p-2 rounded-full border border-primary">
                        <div
                          className={`bg-gradient-to-r ${service.color} text-transparent bg-clip-text`}
                        >
                          <div className="w-4 h-4 flex items-center justify-center">
                            {React.cloneElement(service.icon, { className: "w-4 h-4" })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h4
                      className={`text-lg font-medium tracking-tighter ${
                        index <= activeService ? "text-white" : "text-zinc-500"
                      }`}
                    >
                      {service.name}
                    </h4>
                    <p
                      className={`text-sm ${
                        index <= activeService ? "text-zinc-400" : "text-zinc-600"
                      }`}
                    >
                      {service.multiplier}x multiplier
                    </p>
                  </div>
                  {index <= activeService && (
                    <div className="text-primary font-medium">✓ Active</div>
                  )}
                </div>

                {index < services.length - 1 && (
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                    <ArrowRight
                      className={`w-4 h-4 rotate-90 ${
                        index < activeService ? "text-primary" : "text-zinc-600"
                      }`}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Side - Results Visualization */}
          <div className="text-center">
            <div className="relative">
              {/* Lead Counter */}
              <div className="p-8 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-800 hover:to-gray-800 hover:shadow-lg hover:scale-[1.02] transition-all duration-300 mb-8">
                <div className="text-6xl md:text-7xl font-bold text-white mb-4 font-mono tracking-tighter">
                  {leadCount.toLocaleString()}
                </div>
                <div className="text-xl text-zinc-400 mb-2">Monthly Leads</div>
                <div className="flex items-center justify-center gap-2">
                  <TrendingUp className="w-5 h-5 text-pink-400" />
                  <span className="font-medium bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 text-transparent bg-clip-text">
                    {Math.round((totalMultiplier - 1) * 100)}% increase
                  </span>
                </div>
              </div>

              {/* Progress Bars */}
              <div className="space-y-1.5 mb-6">
                {services.map((service, index) => (
                  <div key={index} className="flex items-center gap-6">
                    <div className="w-40 text-right text-sm text-zinc-400">{service.name}</div>
                    <div className="flex-1 bg-gray-800 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${service.color} transition-all duration-1000 ${
                          index <= activeService ? "opacity-100" : "opacity-30"
                        }`}
                        style={{
                          width:
                            index <= activeService
                              ? `${Math.min(service.multiplier * 30, 100)}%`
                              : "0%",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <Button
                variant="default"
                size="lg"
                className="w-full sm:w-auto px-8 py-3 text-white bg-gradient-to-br from-purple-700 via-indigo-600 to-primary transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Start Growth Journey
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-xl transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-800 hover:to-gray-800 hover:shadow-lg hover:scale-[1.02] text-center">
            <div className="text-3xl font-bold mb-2 text-white">500%</div>
            <div className="text-zinc-400">Average Lead Increase</div>
          </div>
          <div className="p-6 rounded-xl transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-800 hover:to-gray-800 hover:shadow-lg hover:scale-[1.02] text-center">
            <div className="text-3xl font-bold mb-2 text-white">90 Days</div>
            <div className="text-zinc-400">To See Full Results</div>
          </div>
          <div className="p-6 rounded-xl transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-800 hover:to-gray-800 hover:shadow-lg hover:scale-[1.02] text-center">
            <div className="text-3xl font-bold mb-2 text-white">24/7</div>
            <div className="text-zinc-400">Continuous Optimization</div>
          </div>
        </div>
      </div>
    </Container>
  );
}
