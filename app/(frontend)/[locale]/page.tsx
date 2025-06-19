import HeroUSP from "./_sections/HomeUSP";
import { HomeAbout } from "./_sections/HomeAboutUs";
import HomeHero from "./_sections/HomeHero";
import HomeFeatures from "./_sections/HomeFeatures";
import { HomePartners } from "./_sections/HomePartners";
import HomeFiller from "./_sections/HomeFiller";
import HomeLeadGrowth from "./_sections/HomeLeadGrowth";
import HomeOffices from "./_sections/HomeOffices";
import { HomeReadyConnect } from "./_sections/HomeReadyConnect";
import HomeStats from "./_sections/HomeStats";
import HomeServices from "./_sections/HomeServices";
import { HomeFinalCTA } from "./_sections/HomeFinalCTA";
import HomeTestimonials from "./_sections/HomeTestimonials";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeAbout />
      {/* <HomePartners /> */}
      <HomeServices />
      {/* <HeroUSP /> */}
      <HomeLeadGrowth />
      <HomeStats />
      {/* <HomeFeatures /> */}
      {/* <HomeFiller /> */}

      <HomeOffices />
      {/* <HomeTestimonials /> */}
      <HomeFinalCTA />
      {/* <HomeReadyConnect /> */}
    </>
  );
}
