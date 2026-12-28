import Hero from "../components/sections/Hero";
import Introduction from "../components/sections/Introduction";
import FeaturedMenu from "../components/sections/FeaturedMenu";
import OurStory from "../components/sections/OurStory";
import Experience from "../components/sections/Experience";
import ReservationCTA from "../components/sections/ReservationCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <FeaturedMenu />
      <OurStory />
      <Experience />
      <ReservationCTA />
    </>
  );
}