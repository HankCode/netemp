import HeroUSP from "./_sections/HomeUSP";
import { HomeAbout } from "./_sections/HomeAboutUs";
import HomeHero from "./_sections/HomeHero";
import HomeServices from "./_sections/HomeServices";
import HomeTextReveal from "./_sections/HomeTextReveal";
import HomeTeam from "./_sections/HomeTeam";
import HomeSEO from "./_sections/HomeSEO";
import { HomeReasons } from "./_sections/HomeReasons";
import HomeFeatures from "./_sections/HomeFeatures";
import { HomePartners } from "./_sections/HomePartners";
import HomeFiller from "./_sections/HomeFiller";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeAbout />
      <HomePartners />
      {/* <HeroUSP /> */}
      {/* <HomeReasons /> */}
      {/* <HomePartners /> */}
      {/* <HomeSEO /> */}
      <HomeFeatures />
      <HomeFiller />
      <HomeTeam />
    </>
  );
}
