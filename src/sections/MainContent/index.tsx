import { HeroSection } from "@/sections/HeroSection";
import { CountdownSection } from "@/sections/CountdownSection";
import { DayDetailsSection } from "@/sections/DayDetailsSection";
import { GoodNightSection } from "@/sections/GoodNightSection";
import { RsvpSection } from "@/sections/RsvpSection";
import { FooterSection } from "@/sections/FooterSection";

export const MainContent = () => {
  return (
    <main className="bg-[#FAF6F2] box-border caret-transparent outline-[3px]">
      <HeroSection />
      <CountdownSection />
      <DayDetailsSection />
      <img
        src="https://c.animaapp.com/gADq8Fnr99KwOlxflEtgjg/assets/rsvp-top-border.png"
        alt=""
        className="pointer-events-none block w-full max-w-full"
      />
      <GoodNightSection />
      <img
        src="https://c.animaapp.com/gADq8Fnr99KwOlxflEtgjg/assets/rsvp-top-border.png"
        alt=""
        className="pointer-events-none block w-full max-w-full"
      />
      <RsvpSection />
      <FooterSection />
    </main>
  );
};
