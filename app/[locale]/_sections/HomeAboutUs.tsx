import ConsultationDialog from "@/components/consultation-dialog";
import Container from "@/components/Container";
import { AvatarCircles } from "@/components/ui/avatar-circles";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import ButtonGrid from "./_components/button-grid";
import { useTranslations } from "next-intl";

const avatars = [
  {
    imageUrl: "/img/avatars/henrik.png",
    profileUrl: "https://github.com/dillionverma",
    name: "Henrik Näsmark",
    role: "CEO & Co-Founder / Full Stack Developer",
    email: "henrik@nordedge.io",
  },
  {
    imageUrl: "/img/avatars/johan.png",
    profileUrl: "https://github.com/sanjay-mali",
    role: "COO / SEO & Analytics",
    name: "Johan Åberg",
  },
  {
    imageUrl: "/img/avatars/andreas.png",
    profileUrl: "https://github.com/tomonarifeehan",
    name: "Andreas Alnatour",
    role: "Photographer / SEO & Analytics Expert",
  },
  {
    imageUrl: "/img/avatars/per.png",
    profileUrl: "https://github.com/BankkRoll",
    name: "Per Solander",
    role: "Art Director / Web Designer",
  },
  {
    imageUrl: "/img/avatars/christopher.png",
    profileUrl: "https://github.com/safethecode",
    name: "Christopher Johnson",
    role: "Photographer / SEO & Analytics Expert",
  },
];

export function HomeAbout() {
  const t = useTranslations("HomePage");
  return (
    // <section className="bg-[#020305]/20">
    <>
      <section className="bg-transparent text-white" id="about">
        <Container section className="">
          <div className="xl:text-2xl text-lg max-w-4xl mx-auto text-center !leading-[1.7]">
            {t("about.p-1")}

            <AvatarCircles className="px-2 mx-1 align-middle" numPeople={5} avatarUrls={avatars} />
            {t("about.p-2")}
          </div>
          {/* <TextGradientScroll
            className="xl:text-2xl text-lg max-w-4xl mx-auto !text-center !leading-[1.6]"
            text="We are a team
            of developers, designers, SEO experts and digital strategists who understands that the
            competition online today for clients is though. So we stay up to date with the latest
            tools, techniques, and trends—making sure you get an edge over your online competition
            and hypercharge your growth."
          /> */}
          <div className="mt-12 text-center">
            <ButtonGrid />
          </div>
          <div className="text-center mt-16">
            <ConsultationDialog
              button={
                // <EyeCatchingButton_v1 className="px-10 h-12 bg-white text-base">
                <Button
                  variant="ghost"
                  size="lg"
                  className="border-[1px] border-primary !hover:border-white !hover:bg-transparent !hover:text-white"
                >
                  {/* <Calendar className="mr-1.5 !h-5 !w-5" /> */}
                  <Calendar className="mr-1.5 h-4 w-4" />
                  {t("about.main-cta")}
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
