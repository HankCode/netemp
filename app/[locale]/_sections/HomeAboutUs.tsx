import ConsultationDialog from "@/components/consultation-dialog";
import Container from "@/components/Container";
import { AvatarCircles } from "@/components/ui/avatar-circles";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import ButtonGrid from "./_components/button-grid";
import { FlipWords } from "./_components/hero-flip-words";

const avatars = [
  {
    imageUrl: "https://avatars.githubusercontent.com/u/16860528",
    profileUrl: "https://github.com/dillionverma",
  },
  {
    imageUrl: "https://avatars.githubusercontent.com/u/20110627",
    profileUrl: "https://github.com/tomonarifeehan",
  },
  {
    imageUrl: "https://avatars.githubusercontent.com/u/106103625",
    profileUrl: "https://github.com/BankkRoll",
  },
  {
    imageUrl: "https://avatars.githubusercontent.com/u/59228569",
    profileUrl: "https://github.com/safethecode",
  },
  {
    imageUrl: "https://avatars.githubusercontent.com/u/59442788",
    profileUrl: "https://github.com/sanjay-mali",
  },
  {
    imageUrl: "https://avatars.githubusercontent.com/u/89768406",
    profileUrl: "https://github.com/itsarghyadas",
  },
];

export function HomeAbout() {
  return (
    // <section className="bg-[#020305]/20">
    <>
      <section className="bg-transparent text-white">
        <Container section className="">
          <div className="xl:text-2xl text-lg max-w-4xl mx-auto text-center !leading-[1.6]">
            We are a team
            <AvatarCircles className="px-2 mx-1 align-middle" numPeople={5} avatarUrls={avatars} />
            of developers, designers, SEO experts and digital strategists who understands that the
            competition online today for clients is though. So we stay up to date with the latest
            tools, techniques, and trends—making sure you get an edge over your online competition
            and hypercharge your growth.
          </div>
          <div className="mt-12 text-center">
            <ButtonGrid />
          </div>
          <div className="text-center mt-16">
            <ConsultationDialog
              button={
                // <EyeCatchingButton_v1 className="px-10 h-12 bg-white text-base">
                <Button
                  variant="ghost"
                  className="border-[1px] border-purple-500 !hover:border-white !hover:bg-transparent !hover:text-white"
                >
                  {/* <Calendar className="mr-1.5 !h-5 !w-5" /> */}
                  <Calendar className="mr-1.5 !h-5 !w-5" />
                  {/* {t("button")} */}
                  Book a free consultation
                </Button>
              }
            />
          </div>
        </Container>
      </section>
      {/* <section>
        <Container section className="">
          <div className="relative text-[60px] font-medium max-w-6xl leading-tight mx-auto text-white">
            We craft
            <br /> <FlipWords />
            <br />
            digital experiences
          </div>
        </Container>
      </section> */}
    </>
  );
}
