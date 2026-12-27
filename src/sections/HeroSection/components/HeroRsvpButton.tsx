import type { MouseEvent } from "react";
import { ChevronUp } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";

export const HeroRsvpButton = () => {
  const { t } = useLanguage();

  // Tapping does the same as swiping: it moves on to the section after the hero.
  const scrollToNext = (event: MouseEvent<HTMLButtonElement>) => {
    event.currentTarget
      .closest("section")
      ?.nextElementSibling?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Reveal
      as="div"
      trigger="intro"
      variant="bloom"
      duration={1.1}
      delay={1.1}
      className="absolute z-10 bottom-8 inset-x-0 flex justify-center"
    >
      <button
        type="button"
        onClick={scrollToNext}
        className="hero-text items-center bg-transparent caret-transparent gap-x-2 flex flex-col outline-[3px] gap-y-2 text-center p-0 hover:opacity-80 transition-opacity cursor-pointer"
      >
        <div className="animate-soft-bounce box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px]">
          <ChevronUp size={20} strokeWidth={3} />
        </div>
        <span className="text-[15px] font-bold box-border caret-transparent block tracking-[1px] ltr:pl-[1px] max-[379px]:text-[13px] max-[379px]:tracking-[0.8px] max-[339px]:text-[11px] max-[339px]:tracking-[0.5px] leading-4 min-h-[auto] min-w-[auto] outline-[3px] uppercase">
          {t("hero.swipe")}
        </span>
      </button>
    </Reveal>
  );
};
