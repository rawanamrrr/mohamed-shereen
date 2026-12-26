import { useEffect, useState, type ReactNode } from "react";
import { useLanguage } from "@/i18n";
import { FamilyName } from "@/sections/HeroSection/components/FamilyName";
import { HeroName } from "@/sections/HeroSection/components/HeroName";
import {
  INTRO_FAMILIES_EVENT,
  INTRO_FINISHED_EVENT,
  INTRO_LEAVING_EVENT,
} from "@/sections/HeroSection/components/HeroVideo";

// First scene of the hero: the two families' invitation. It drops in as the
// envelope opens, stays while the video plays through, and melts away just before the
// video repeats and the couple's names appear (HeroVideo sends these moments).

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

  const small =
    "text-base font-bold uppercase leading-6 tracking-[1.6px] max-[339px]:text-sm tab:text-lg tab:tracking-[4.5px] tab:leading-7";
  // Keeps the names off the dark drapes; the Arabic ones are shorter, so they come in further.
  const inset = lang === "ar" ? "mx-[11%]" : "mx-[5.5%] tab:mx-[2.5%]";
  const family = (side: "left" | "right") => (
    <div dir={lang === "ar" ? "rtl" : "ltr"}>
      {/* The right one is nudged sideways, clear of the palm tree behind it. */}
      <p
        className={`relative text-base font-bold leading-6 tab:text-xl ${side === "right" ? "left-8 tab:-left-12" : ""}`}
        style={{ textShadow: "none" }}
      >
        {t("hero.familyTitle")}
      </p>
      {lang === "en" ? (
        <div className="mt-1.5 text-[clamp(36px,11vw,52px)] wide:text-[43px] tab:mt-2 tab:text-6xl">
          <FamilyName shape={NAMES[side].first} label={t(`hero.family.${side}.first`)} />
          <div className="h-[0.42em]"></div>
          <FamilyName shape={NAMES[side].last} label={t(`hero.family.${side}.last`)} />
        </div>
      ) : (
        <div className="font-names text-[clamp(36px,11vw,52px)] wide:text-[43px] leading-[1.15] tab:text-6xl tab:leading-[1.15]">
          <span className="block">{t(`hero.family.${side}.first`)}</span>
          <span className="block whitespace-nowrap">{t(`hero.family.${side}.last`)}</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-2.5 pb-[5svh] tab:pb-0 tab:pt-[4svh]">
      <div className="hero-text hero-scale hero-lift relative w-full max-w-[430px] wide:max-w-[390px] px-2 text-center tab:max-w-[560px]">
        <Line phase={phase} enter={0} leave={0}>
          <p className={small}>{t("hero.familiesOf")}</p>
        </Line>
        {/* Stepped: left family on top, "&" in the middle, right family lower. The sides
            are the same in both languages. Equal space above and below keeps them centred
            between the two sentences. */}
        <div dir="ltr" className="my-[calc(36px+6.5svh)] flex flex-col [@media(max-height:600px)]:my-[calc(22px+6.5svh)] tab:my-[calc(36px+11svh)] wide:my-[91px]">
          <Line phase={phase} enter={0.25} leave={0.06} className={`self-start ${inset}`}>
            {family("left")}
          </Line>
          <Line
            phase={phase}
            enter={0.45}
            leave={0.09}
            className="relative z-10 -mb-[4.1rem] mt-3 flex justify-center text-4xl max-[339px]:text-3xl tab:-mb-20 tab:mt-4 tab:text-5xl"
          >
            {lang === "en" ? (
              <HeroName shape="amp" label={t("names.and")} />
            ) : (
              <span className="font-names leading-none">{t("names.and")}</span>
            )}
          </Line>
          <Line phase={phase} enter={0.6} leave={0.12} className={`self-end ${inset}`}>
            {family("right")}
          </Line>
        </div>
        <Line phase={phase} enter={0.9} leave={0.18}>
          <p className={small}>{t("hero.inviteYou")}</p>
        </Line>
      </div>
    </div>
  );
};
