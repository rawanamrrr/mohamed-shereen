import { useLayoutEffect } from "react";
import { INTRO_FINISHED_EVENT } from "@/sections/HeroSection/components/HeroVideo";

// Measures the part of the page the guest can really see and gives it to the hero as
// --screen-h (used by .hero-height). Safari on some iPhones counts the space under its bars
// in svh, which made the hero taller than the screen and its picture look zoomed in.
//
// It keeps measuring during the intro, while the page can't scroll, because Safari settles
// its bars a moment after the page opens. After that the height stays fixed, so the hero
// never jumps when the bars hide during scrolling; only turning the phone measures again.
export const useScreenHeight = () => {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    let settled = false;
    let turning = 0;
    let width = window.innerWidth;

    const measure = () => {
      const view = window.visualViewport;
      if (view && Math.abs(view.scale - 1) > 0.01) return; // the guest has pinched to zoom
      const seen = Math.min(window.innerHeight, view?.height ?? Infinity);
      if (seen > 200) root.style.setProperty("--screen-h", `${Math.round(seen)}px`);
    };
    const onResize = () => {
      const turned = window.innerWidth !== width;
      width = window.innerWidth;
      if (turned) {
        // The new height can arrive a moment after the new width, so keep measuring briefly.
        window.clearTimeout(turning);
        turning = window.setTimeout(() => {
          measure();
          turning = 0;
        }, 700);
      }
      if (!settled || turning || !touch) measure(); // computers have no moving bars
    };
    const settle = () => {
      settled = true;
    };

    measure();
    const again = [100, 400, 1000, 2000].map((ms) => window.setTimeout(onResize, ms));
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);
    window.addEventListener("pageshow", onResize);
    window.visualViewport?.addEventListener("resize", onResize);
    window.addEventListener(INTRO_FINISHED_EVENT, settle);
    return () => {
      again.forEach((id) => window.clearTimeout(id));
      window.clearTimeout(turning);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
      window.removeEventListener("pageshow", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
      window.removeEventListener(INTRO_FINISHED_EVENT, settle);
    };
  }, []);
};
