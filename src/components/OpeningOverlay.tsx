import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n";
import { INTRO_FINISHED_EVENT, INTRO_OPENED_EVENT } from "@/sections/HeroSection/components/HeroVideo";

// Invisible full-screen button over the closed envelope. The envelope itself is the
// beginning of the hero video (see HeroVideo).
export const OpeningOverlay = () => {
  const { t } = useLanguage();
  const ref = useRef<HTMLButtonElement>(null);
  const [opened, setOpened] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Always start on the envelope, even after a refresh further down the page.
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    const finish = () => setDone(true);
    window.addEventListener(INTRO_FINISHED_EVENT, finish);
    return () => {
      window.removeEventListener(INTRO_FINISHED_EVENT, finish);
    };
  }, []);

  // Keep the page still until the envelope is open. (Hiding the scrollbar instead
  // would change the page width and make the picture jump.)
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const block = (e: Event) => e.preventDefault();
    node.addEventListener("wheel", block, { passive: false });
    node.addEventListener("touchmove", block, { passive: false });
    return () => {
      node.removeEventListener("wheel", block);
      node.removeEventListener("touchmove", block);
    };
  }, []);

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
      className="absolute inset-0 z-20 h-full w-full cursor-pointer touch-none select-none bg-transparent p-0 [-webkit-tap-highlight-color:transparent]"
    ></button>
  );
};
