import ConsultationDialog from "@/components/consultation-dialog";
import Container from "@/components/Container";
import { AvatarCircles } from "@/components/ui/avatar-circles";
import { Button } from "@/components/ui/button";
import { Archive, Calendar, Stars } from "lucide-react";
import ButtonGrid from "./_components/button-grid";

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
    <section>
      <Container section>
        <div className="xl:text-2xl text-lg max-w-4xl mx-auto text-center leading-relaxed">
          We are a team{" "}
          <AvatarCircles className="mx-1 align-middle" numPeople={5} avatarUrls={avatars} /> of
          software engineers, designers, SEO experts and digital marketers. We understand the
          competition over clients in the current digital landscape is tough. Thats why we stay
          ahead of the curve with the latest tools, techniques, and trends—helping our clients get
          an edge online and achieve sustainable growth.
        </div>
        <div className="mt-12 text-center">
          <ButtonGrid />
        </div>
        <div className="text-center mt-16">
          <ConsultationDialog
            button={
              // <EyeCatchingButton_v1 className="px-10 h-12 bg-white text-base">
              <Button variant="ghost" className="border-[1px] border-purple-500">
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
  );
}
