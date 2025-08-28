"use client";

import ConsultationDialog from "@/components/consultation-dialog";
import Container from "@/components/Container";
import { AvatarCircles } from "@/components/ui/avatar-circles";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown, Rocket } from "lucide-react";
import HeadingKicker from "@/components/HeadingKicker";
import { team } from "@/lib/constants";

export function HomeFinalCTA() {
  return (
    <section className="bg-transparent text-white" id="get-started">
      <Container className="pb-16 md:pb-24">
        <div className="space-y-8">
          <h1 className="relative max-w-6xl mx-auto text-center mb-10 lg:mb-12">Ready to start?</h1>

          <div className="xl:text-2xl text-lg max-w-4xl mx-auto text-center !leading-[1.8]">
            Our expert team{" "}
            <AvatarCircles className="px-2 mx-1 align-middle" numPeople={5} TeamMembers={team} /> is
            here to guide you every step of the way. Let&apos;s discuss how we can accelerate your
            success and create measurable results for your company.
          </div>

          <div className="text-center lg:mt-12 mt-8 space-y-4">
            <ConsultationDialog
              button={
                <Button
                  variant="default"
                  size="lg"
                  className="w-full sm:w-auto px-8 py-3 text-white bg-gradient-to-br from-purple-700 via-indigo-600 to-primary transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              }
            />
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-6xl mx-auto">
          <div className="space-y-2">
            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 text-transparent bg-clip-text">
              Free
            </div>
            <div className="text-zinc-400 text-sm">Initial Consultation</div>
          </div>
          <div className="space-y-2">
            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 text-transparent bg-clip-text">
              30 Days
            </div>
            <div className="text-zinc-400 text-sm">Money-Back Guarantee</div>
          </div>
          <div className="space-y-2">
            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 text-transparent bg-clip-text">
              24/7
            </div>
            <div className="text-zinc-400 text-sm">Dedicated Support</div>
          </div>
        </div>
      </Container>
    </section>
  );
}
