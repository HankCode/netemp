import ConsultationDialog from "@/components/consultation-dialog";
import Container from "@/components/Container";
import { AvatarCircles } from "@/components/ui/avatar-circles";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import ButtonGrid from "./_components/button-grid";
import { useTranslations } from "next-intl";
import HeadingKicker from "@/components/HeadingKicker";
import { team } from "@/lib/constants";

export function HomeAbout() {
  const t = useTranslations("HomePage");
  return (
    // <section className="bg-[#020305]/20">
    <>
      <section className="bg-transparent text-white" id="about">
        <Container section className="">
          {/* <HeadingKicker>About us</HeadingKicker> */}
          <div className="xl:text-2xl text-lg max-w-4xl mx-auto text-center !leading-[1.8]">
            {t("about.p-1")}

            <AvatarCircles className="px-2 mx-1 align-middle" numPeople={5} TeamMembers={team} />
            {t("about.p-2")}
          </div>
          <div className="lg:mt-12 mt-8 text-center">
            <ButtonGrid />
          </div>
          <div className="text-center lg:mt-16 mt-10">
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
