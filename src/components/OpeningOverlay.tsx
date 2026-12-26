import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n";
import { INTRO_FINISHED_EVENT, INTRO_OPENED_EVENT } from "@/sections/HeroSection/components/HeroVideo";

// Invisible full-screen button over the closed envelope. The envelope itself is the
// beginning of the hero video (see HeroVideo). It also keeps the page from scrolling
// until the couple's names are showing.
const UNLOCK_AFTER = 1300; // ms after the names start to appear
const SCROLL_KEYS = ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "];
export const OpeningOverlay = () => {
  const { t } = useLanguage();
  const ref = useRef<HTMLButtonElement>(null);
  const [opened, setOpened] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Always start on the envelope, even after a refresh further down the page.
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    let id = 0;
    const finish = () => {
      id = window.setTimeout(() => setDone(true), UNLOCK_AFTER);
    };
    window.addEventListener(INTRO_FINISHED_EVENT, finish);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(INTRO_FINISHED_EVENT, finish);
    };
  }, []);

  // Keep the page still until the names are showing. (Hiding the scrollbar instead
  // would change the page width and make the picture jump.)
  useEffect(() => {
    if (done) return;
    const block = (e: Event) => e.preventDefault();
    const blockKeys = (e: KeyboardEvent) => {
      // Space must still be able to press the envelope.
      if (e.key === " " && e.target === ref.current) return;
      if (SCROLL_KEYS.includes(e.key)) e.preventDefault();
    };
    const stay = () => {
      if (window.scrollY !== 0) window.scrollTo(0, 0); // e.g. dragging the scrollbar
    };
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });
    window.addEventListener("keydown", blockKeys);
    window.addEventListener("scroll", stay);
    return () => {
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
      window.removeEventListener("keydown", blockKeys);
      window.removeEventListener("scroll", stay);
    };
  }, [done]);

  if (done) return null;

  const open = () => {
    if (opened) return;
    setOpened(true);
    window.dispatchEvent(new Event(INTRO_OPENED_EVENT));
  };

  return (
    <button
      ref={ref}
      type="button"
      aria-label={t("overlay.tapToOpen")}
      onClick={open}
      aria-hidden={opened}
      className={`absolute inset-0 z-20 h-full w-full ${opened ? "cursor-default" : "cursor-pointer"} touch-none select-none bg-transparent p-0 [-webkit-tap-highlight-color:transparent]`}
    ></button>
  );
};
