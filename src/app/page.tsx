import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { ThreeBridges } from "@/components/ThreeBridges";
import { FocusAreas } from "@/components/FocusAreas";
import { Heritage } from "@/components/Heritage";
import { Seasons } from "@/components/Seasons";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ThreeBridges />
      <FocusAreas />
      <Heritage />
      <Seasons />
      <Contact />
    </>
  );
}
