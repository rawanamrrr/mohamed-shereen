import { useEffect, useState } from "react";
import { OpeningOverlay } from "@/components/OpeningOverlay";
import { HeroVideo, INTRO_FINISHED_EVENT } from "@/sections/HeroSection/components/HeroVideo";
import { HeroTitle } from "@/sections/HeroSection/components/HeroTitle";
import { HeroRsvpButton } from "@/sections/HeroSection/components/HeroRsvpButton";

export const HeroSection = () => {
  // While the envelope is up, the hero sits above everything else on the page.
  const [onTop, setOnTop] = useState(true);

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
      {onTop && <div aria-hidden="true" className="fixed inset-0 z-[65] bg-[#F4D7D6]"></div>}
      <section
        className={`hero-height relative items-center box-border caret-transparent flex justify-center outline-[3px] overflow-hidden ${onTop ? "z-[70] bg-[#F4D7D6]" : "bg-[#2F1622]"}`}
      >
        <HeroVideo />
        <HeroTitle />
        <HeroRsvpButton />
        <OpeningOverlay />
      </section>
    </>
  );
};
