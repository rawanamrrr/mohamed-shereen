import { useEffect, useState } from "react";
import { OpeningOverlay } from "@/components/OpeningOverlay";
import { HeroVideo, INTRO_FINISHED_EVENT } from "@/sections/HeroSection/components/HeroVideo";
import { FamiliesIntro } from "@/sections/HeroSection/components/FamiliesIntro";
import { HeroTitle } from "@/sections/HeroSection/components/HeroTitle";
import { HeroRsvpButton } from "@/sections/HeroSection/components/HeroRsvpButton";
import { useScreenHeight } from "@/sections/HeroSection/useScreenHeight";

export const HeroSection = () => {
  // While the envelope is up, the hero sits above everything else on the page.
  const [onTop, setOnTop] = useState(true);
  useScreenHeight();

  useEffect(() => {
    let id = 0;
    const settle = () => {
      id = window.setTimeout(() => setOnTop(false), 700);
    };
    window.addEventListener(INTRO_FINISHED_EVENT, settle);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(INTRO_FINISHED_EVENT, settle);
    };
  }, []);

  return (
    <>
      {onTop && <div aria-hidden="true" className="fixed inset-0 z-[65] bg-[#5B2D39]"></div>}
      <section
        className={`hero-height relative items-center box-border caret-transparent flex justify-center outline-[3px] overflow-hidden ${onTop ? "z-[70] bg-[#5B2D39]" : "bg-[#3A1B23]"}`}
      >
        <HeroVideo />
        <FamiliesIntro />
        <HeroTitle />
        <HeroRsvpButton />
        <OpeningOverlay />
      </section>
    </>
  );
};
