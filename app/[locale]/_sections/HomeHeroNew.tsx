import ConsultationDialog from "@/components/consultation-dialog";
import { useTranslations } from "next-intl";
import Container from "@/components/Container";
import { Button } from "@/components/ui/button";

export default function HomeHeroNew() {
  const t = useTranslations("ConsultUs");
  return (
    <div className="relative min-h-screen">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('/img/bg_nordic_edge.png')] bg-cover bg-center bg-no-repeat" />

      {/* Overlay */}
      {/* <div className="absolute inset-0 bg-black/50" /> */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/80" />

      {/* Content */}
      <Container className="relative z-40 text-white text-center pt-48 xl:pt-64 pb-40">
        <div className="relative text-3xl xl:text-[74px] font-medium max-w-6xl leading-tight mx-auto">
          We build cool AI-powered
          <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block font-semibold text-transparent bg-clip-text">
            digtal growth systems
          </span>{" "}
          {/* <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block font-semibold text-transparent bg-clip-text">
            digital edge
          </span>{" "} */}
        </div>
        <p className="mb-10 mt-6 max-w-2xl mx-auto text-zinc-300 leading-relaxed text-lg xl:text-xl">
          We craft AI-powered digital growth systems giving you the advantage you needed to
          outperform your competition.
        </p>
        <ConsultationDialog
          button={
            <Button size="lg">
              {/* <Button className="!bg-[#428b91]"> */}
              {/* <Stars className="mr-1.5 !h-5 !w-5" /> */}
              Start journey
            </Button>
          }
        />
      </Container>
    </div>
  );
}
