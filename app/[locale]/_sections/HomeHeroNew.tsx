import ConsultationDialog from "@/components/consultation-dialog";
import Container from "@/components/Container";
import { Button } from "@/components/ui/button";

export default function HomeHeroNew() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video autoPlay muted loop playsInline className="absolute h-full w-full object-cover">
          <source src="/video/hero_bg_video.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/80" />

      {/* Content */}
      <Container className="relative z-40 text-white text-center pt-48 xl:pt-56 pb-40">
        <div className="relative text-[62px] font-medium max-w-6xl leading-tight mx-auto">
          Upgrade your digital game,
          <br />
          <div className="bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
            hypercharge your growth
          </div>
        </div>
        <p className="mb-10 mt-8 max-w-[625px] mx-auto text-zinc-300 leading-relaxed text-lg xl:text-[22px]">
          We craft holistic digital solutions designed to give you the edge you need to win your{" "}
          <span className="whitespace-nowrap">competition online.</span>
        </p>
        <ConsultationDialog button={<Button size="lg">Start journey</Button>} />
      </Container>
    </div>
  );
}
