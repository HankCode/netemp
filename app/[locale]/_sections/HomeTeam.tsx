"use client";

import { AnimatedGradientText } from "@/components/animated-gradient";
import Container from "@/components/Container";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

export default function HomeTeam() {
  const team = [
    {
      name: "Johan Åberg",
      title: "COO / SEO & Analytics Expert",
      email: "johan@nordedge.se",
      image: "/img/team/johan.webp",
    },
    {
      name: "Christopher Johnson",
      title: "Photographer / SEO & Analytics Expert",
      email: "christopher@nordedge.se",
      image: "/img/team/christoffer.webp",
    },
    {
      name: "Andreas Alnatour",
      title: "Photographer / SEO & Analytics Expert",
      email: "andreas@nordedge.se",
      image: "/img/team/andreas.webp",
    },
    {
      name: "Daniel Alnatour",
      title: "SEO & Analytics Expert",
      email: "daniel@nordedge.se",
      image: "/img/team/daniel.webp",
    },
    // {
    //   name: "Henrik Näsmark",
    //   title: "Web Developer & UX/UI Designer",
    //   email: "henrik@nordedge.se",
    //   image: "/img/team/henrik.webp",
    // },
    {
      name: "Emma Thompson",
      title: "UX Researcher",
      email: "emma@company.com",
      image: "/img/team/christoffer.webp",
    },
    {
      name: "Michael Brown",
      title: "Marketing Director",
      email: "michael@company.com",
      image: "/img/team/christoffer.webp",
    },
    {
      name: "Lisa Anderson",
      title: "Content Strategist",
      email: "lisa@company.com",
      image: "/img/team/christoffer.webp",
    },
    {
      name: "Robert Taylor",
      title: "Operations Manager",
      email: "robert@company.com",
      image: "/img/team/christoffer.webp",
    },
  ];

  return (
    <section className="w-full py-20 text-white">
      <Container section>
        <div className="text-center">
          <div className="z-10 flex items-center justify-center mb-2">
            <AnimatedGradientText>
              <span
                className={cn(
                  `inline animate-gradient bg-gradient-to-r from-[#ffaa40] via-[#9c40ff] to-[#ffaa40] bg-[length:var(--bg-size)_100%] bg-clip-text text-transparent`
                )}
              >
                Our team
              </span>
              <ChevronRight className="ml-1 size-3 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5" />
            </AnimatedGradientText>
          </div>
          <h1 className="relative max-w-4xl mx-auto">
            Meet the experienced professionals behind our{" "}
            <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
              outstanding services.
            </span>
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {team.map((member, index) => (
            <Card key={index} className="group relative overflow-hidden border-0 bg-zinc-900 p-6">
              <div className="flex flex-col items-center space-y-4">
                <div className="relative h-40 w-40">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-[2px] rounded-full bg-zinc-900">
                    <img
                      alt={member.name}
                      className="rounded-full object-cover w-full h-full"
                      src={member.image || "/placeholder.svg"}
                    />
                  </div>
                </div>
                <div className="space-y-2 text-center">
                  <h3 className="text-xl font-bold text-white">{member.name}</h3>
                  <p className="text-sm text-violet-400">{member.title}</p>
                  <p className="text-sm text-gray-400">{member.email}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
