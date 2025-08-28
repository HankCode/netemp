import ConsultationDialog from "@/components/consultation-dialog";
import Container from "@/components/Container";
import { AvatarCircles } from "@/components/ui/avatar-circles";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import HeadingKicker from "@/components/HeadingKicker";
import { team } from "@/lib/constants";

export function HomeAbout() {
  const t = useTranslations("HomePage");

  return (
    <>
      <section className="bg-transparent text-white" id="about">
        <Container section className="">
          <HeadingKicker>About us</HeadingKicker>

          <div className="xl:text-2xl text-lg max-w-4xl mx-auto text-center !leading-[1.8]">
            {t("about.p-1")}
            <AvatarCircles
              className="px-2 mx-1 align-middle"
              numPeople={5}
              TeamMembers={team}
            />
            {t("about.p-2")}
          </div>

          <div className="text-center lg:mt-12 mt-8">
            <ConsultationDialog
              button={
                <Button variant="outline" size="lg">
                  See our services
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              }
            />
          </div>
        </Container>
      </section>
    </>
  );
}
