import { useEffect, useState, type ReactNode } from "react";
import { useLanguage } from "@/i18n";
import { FamilyName } from "@/sections/HeroSection/components/FamilyName";
import { HeroName } from "@/sections/HeroSection/components/HeroName";
import {
  INTRO_FAMILIES_EVENT,
  INTRO_FINISHED_EVENT,
  INTRO_LEAVING_EVENT,
} from "@/sections/HeroSection/components/HeroVideo";
import {
  heroDateLine,
  heroNamesHeight,
  heroSmallLine,
  heroTextBox,
  heroTopLine,
} from "@/sections/HeroSection/heroLines";

// First scene of the hero: the two families' invitation. It drops in as the
// envelope opens, stays while the video plays through, and melts away just before the
// video repeats and the couple's names appear (HeroVideo sends these moments).

// "left" and "right" are the sides in English; Arabic mirrors them.
const NAMES = {
  left: { first: "yahia", last: "sharabash" },
  right: { first: "nagy", last: "abouelhana" },
} as const;

type Phase = "waiting" | "shown" | "leaving" | "gone";

const look = {
  waiting: "opacity-0 -translate-y-7 blur-[4px]",
  shown: "opacity-100 translate-y-0 blur-0",
  leaving: "opacity-0 translate-y-6 blur-[4px]",
} as const;

type VisiblePhase = Exclude<Phase, "gone">;
type LineProps = { phase: VisiblePhase; enter: number; leave: number; className?: string; children: ReactNode };

const Line = ({ phase, enter, leave, className = "", children }: LineProps) => (
  <div
    className={`transition-[opacity,transform,filter] motion-reduce:transform-none ${
      phase === "leaving" ? "ease-in" : "ease-[cubic-bezier(0.22,1,0.36,1)]"
    } ${look[phase]} ${className}`}
    style={{
      transitionDuration: phase === "leaving" ? "0.6s" : "1.1s",
      transitionDelay: `${phase === "leaving" ? leave : enter}s`,
    }}
  >
    {children}
  </div>
);

export const FamiliesIntro = () => {
  const { t, lang } = useLanguage();
  const [phase, setPhase] = useState<Phase>("waiting");

  useEffect(() => {
    let id = 0;
    const show = () => setPhase("shown");
    const leave = () => setPhase("leaving");
    // The last line is still fading as the names start to appear.
    const end = () => {
      id = window.setTimeout(() => setPhase("gone"), 500);
    };
    window.addEventListener(INTRO_FAMILIES_EVENT, show);
    window.addEventListener(INTRO_LEAVING_EVENT, leave);
    window.addEventListener(INTRO_FINISHED_EVENT, end);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(INTRO_FAMILIES_EVENT, show);
      window.removeEventListener(INTRO_LEAVING_EVENT, leave);
      window.removeEventListener(INTRO_FINISHED_EVENT, end);
    };
  }, []);

  if (phase === "gone") return null;

  const family = (side: "left" | "right") => (
    <div dir={lang === "ar" ? "rtl" : "ltr"}>
      <p
        className="text-base font-bold leading-6 md:text-xl"
        style={{ textShadow: "none" }}
      >
        {t("hero.familyTitle")}
      </p>
      {lang === "en" ? (
        <div className="mt-1.5 text-[clamp(28px,9.7vw,46px)] md:mt-2 md:text-[62px]">
          <FamilyName shape={NAMES[side].first} label={t(`hero.family.${side}.first`)} />
          <div className="h-[0.42em]"></div>
          <FamilyName shape={NAMES[side].last} label={t(`hero.family.${side}.last`)} />
        </div>
      ) : (
        <div className="font-names text-[clamp(34px,11.8vw,56px)] leading-[1.15] md:text-[68px] md:leading-[1.15]">
          <span className="block">{t(`hero.family.${side}.first`)}</span>
          <span className="block whitespace-nowrap">{t(`hero.family.${side}.last`)}</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-2.5">
      <div className={`${heroTextBox} w-full max-w-[430px] md:max-w-[560px]`}>
        <Line phase={phase} enter={0} leave={0}>
          <p className={heroTopLine}>{t("hero.familiesOf")}</p>
        </Line>
        {/* Both families on one line with "&" between them; the first is on the left in
            English and on the right in Arabic. Sized to stay between the dark drapes. The
            padding centres them between the two sentences. */}
        <div
          dir={lang === "ar" ? "rtl" : "ltr"}
          className={`${heroNamesHeight} flex items-center justify-center pt-3 [@media(max-height:600px)]:pt-7 md:pt-0`}
        >
          <div className="flex items-end justify-center gap-[clamp(6px,2vw,12px)] md:gap-4">
            <Line phase={phase} enter={0.25} leave={0.06}>
              {family("left")}
            </Line>
            <Line
              phase={phase}
              enter={0.45}
              leave={0.09}
              className={`text-[clamp(20px,6vw,30px)] md:text-4xl ${lang === "en" ? "mb-[1.05em]" : "mb-[2.1em]"}`}
            >
              {lang === "en" ? (
                <HeroName shape="amp" label={t("names.and")} />
              ) : (
                <span className="block font-names leading-none">{t("names.and")}</span>
              )}
            </Line>
            <Line phase={phase} enter={0.6} leave={0.12}>
              {family("right")}
            </Line>
          </div>
        </div>
        <Line phase={phase} enter={0.9} leave={0.18}>
          <p className={`${heroDateLine} max-[339px]:text-sm`}>{t("hero.inviteYou")}</p>
        </Line>
        {/* Room for the couple's last two lines, so both texts start at the same height. */}
        <p aria-hidden="true" className={`${heroSmallLine} invisible`}>&nbsp;</p>
        <p aria-hidden="true" className={`${heroSmallLine} invisible`}>&nbsp;</p>
      </div>
    </div>
  );
};
