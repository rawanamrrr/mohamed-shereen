import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import { HeroName } from "@/sections/HeroSection/components/HeroName";
import { heroDateLine, heroSmallLine, heroTextBox, heroTopLine } from "@/sections/HeroSection/heroLines";

export const HeroTitle = () => {
  const { t, lang } = useLanguage();
  // Fixed-height boxes, so the names sit where the text did.
  const nameBox = "flex h-[127px] items-center justify-center text-6xl md:h-32 md:text-8xl";
  return (
    <div className={heroTextBox}>
      <Reveal as="p" trigger="intro" variant="bloom" duration={1.1} delay={0} className={heroTopLine}>
        {t("hero.theWeddingOf")}
      </Reveal>
      <div className="text-6xl box-border caret-transparent leading-[75px] min-h-[auto] min-w-[auto] outline-[3px] font-classic_script_mn md:text-8xl md:leading-[96px]">
        <Reveal as="span" trigger="intro" variant="bloom" duration={1.1} delay={0.18} className={lang === "en" ? nameBox : "font-names text-6xl box-border caret-transparent block leading-[95px] pl-8 pr-10 py-4 overflow-visible outline-[3px] md:text-8xl md:leading-[96px]"}>
          {lang === "en" ? <HeroName shape="first" label={t("names.first")} /> : t("names.first")}
        </Reveal>
        <Reveal as="span" trigger="intro" variant="bloom" duration={1.1} delay={0.36} className={lang === "en" ? "my-1 flex h-9 items-center justify-center text-3xl md:h-12 md:text-5xl" : "font-names text-3xl box-border caret-transparent block leading-9 outline-[3px] my-1 md:text-5xl md:leading-[48px]"}>
          {lang === "en" ? <HeroName shape="amp" label={t("names.and")} /> : t("names.and")}
        </Reveal>
        <Reveal as="span" trigger="intro" variant="bloom" duration={1.1} delay={0.5} className={lang === "en" ? nameBox : "font-names text-6xl box-border caret-transparent block leading-[95px] pl-8 pr-14 py-4 overflow-visible outline-[3px] md:text-8xl md:leading-[96px]"}>
          {lang === "en" ? <HeroName shape="second" label={t("names.second")} /> : t("names.second")}
        </Reveal>
      </div>
      <Reveal as="p" trigger="intro" variant="bloom" duration={1.1} delay={0.68} className={heroDateLine}>
        {t("hero.date")}
      </Reveal>
      <Reveal as="p" trigger="intro" variant="bloom" duration={1.1} delay={0.8} className={heroSmallLine}>
        {t("hero.time")}
      </Reveal>
      <Reveal as="p" trigger="intro" variant="bloom" duration={1.1} delay={0.92} className={heroSmallLine}>
        {t("hero.inShaaAllah")}
      </Reveal>
    </div>
  );
};
