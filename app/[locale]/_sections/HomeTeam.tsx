"use client";

import { AnimatedGradientText } from "@/components/animated-gradient";
import Container from "@/components/Container";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import { team, TeamMember } from "@/lib/constants";

export default function HomeTeam() {
  return (
    <section className="w-full text-white">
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
            Meet the professionals
            <br />
            behind our{" "}
            <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
              outstanding services
            </span>
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {team.map((member: TeamMember, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden border-0 transition-colors bg-gradient-to-br from-gray-800 to-gray-900 p-4"
            >
              <div className="flex flex-col items-center space-y-4">
                <div className="relative h-40 w-40">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-[2px] rounded-full transition-colors bg-gradient-to-br from-gray-800 to-gray-900">
                    <img
                      alt={member.name}
                      className="rounded-full object-cover w-full h-full"
                      src={member.image || "/placeholder.svg"}
                    />
                  </div>
                </div>
                <div className="space-y-2 text-center">
                  <h3 className="text-xl font-medium text-white">{member.name}</h3>
                  <p className="text-sm text-indigo-400">{member.role}</p>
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
