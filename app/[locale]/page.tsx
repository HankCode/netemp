import HeroUSP from "./_sections/HomeUSP";
import { HomeAbout } from "./_sections/HomeAboutUs";
import HomeHero from "./_sections/HomeHero";
import HomeServices from "./_sections/HomeServices";
import HomeTextReveal from "./_sections/HomeTextReveal";
import { HomeFeatures } from "./_sections/HomeFeatures";
import HomeTeam from "./_sections/HomeTeam";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeAbout />
      <HeroUSP />
      <HomeServices />
      <HomeTeam />
      {/* <HomeTextReveal /> */}
      {/* <HomeFeatures /> */}
    </>
  );
}
