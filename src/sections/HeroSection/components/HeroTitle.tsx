import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import { HeroName } from "@/sections/HeroSection/components/HeroName";

export const HeroTitle = () => {
  const { t, lang } = useLanguage();
  // Fixed-height boxes, so the names sit where the text did.
  const nameBox = "flex h-[127px] items-center justify-center text-6xl tab:h-32 tab:text-8xl";
  return (
    <div className="hero-text hero-scale hero-lift relative top-4 [@media(max-height:600px)]:-top-3 tab:-top-4 items-center box-border caret-transparent flex flex-col min-h-[auto] min-w-[auto] outline-[3px] text-center z-10">
      <Reveal as="p" trigger="intro" variant="bloom" duration={1.1} delay={0} className="relative top-2 [@media(max-height:600px)]:top-6 tab:-top-2 text-base font-bold box-border caret-transparent tracking-[1.2px] ltr:pl-[1.2px] tab:ltr:pl-[17px] leading-5 min-h-[auto] min-w-[auto] outline-[3px] uppercase mb-4 tab:text-lg tab:tracking-[6.3px] tab:leading-7">
        {t("hero.theWeddingOf")}
      </Reveal>
      <div className="text-6xl box-border caret-transparent leading-[75px] min-h-[auto] min-w-[auto] outline-[3px] font-classic_script_mn tab:text-8xl tab:leading-[96px]">
        <Reveal as="span" trigger="intro" variant="bloom" duration={1.1} delay={0.18} className={lang === "en" ? nameBox : "font-names text-6xl box-border caret-transparent block leading-[95px] pl-8 pr-10 py-4 overflow-visible outline-[3px] tab:text-8xl tab:leading-[96px]"}>
          {lang === "en" ? <HeroName shape="first" label={t("names.first")} /> : t("names.first")}
        </Reveal>
        <Reveal as="span" trigger="intro" variant="bloom" duration={1.1} delay={0.36} className={lang === "en" ? "my-1 flex h-9 items-center justify-center text-3xl tab:h-12 tab:text-5xl" : "font-names text-3xl box-border caret-transparent block leading-9 outline-[3px] my-1 tab:text-5xl tab:leading-[48px]"}>
          {lang === "en" ? <HeroName shape="amp" label={t("names.and")} /> : t("names.and")}
        </Reveal>
        <Reveal as="span" trigger="intro" variant="bloom" duration={1.1} delay={0.5} className={lang === "en" ? nameBox : "font-names text-6xl box-border caret-transparent block leading-[95px] pl-8 pr-14 py-4 overflow-visible outline-[3px] tab:text-8xl tab:leading-[96px]"}>
          {lang === "en" ? <HeroName shape="second" label={t("names.second")} /> : t("names.second")}
        </Reveal>
      </div>
      <Reveal as="p" trigger="intro" variant="bloom" duration={1.1} delay={0.68} className="text-base font-bold box-border caret-transparent tracking-[1.6px] ltr:pl-[1.6px] tab:ltr:pl-[15px] leading-5 min-h-[auto] min-w-[auto] outline-[3px] uppercase mt-5 tab:text-lg tab:tracking-[4.5px] tab:leading-7">
        {t("hero.date")}
      </Reveal>
      <Reveal as="p" trigger="intro" variant="bloom" duration={1.1} delay={0.8} className="text-base font-bold box-border caret-transparent tracking-[1.6px] ltr:pl-[1.6px] tab:ltr:pl-[15px] leading-5 min-h-[auto] min-w-[auto] outline-[3px] uppercase mt-1.5 tab:text-lg tab:tracking-[4.5px] tab:leading-7">
        {t("hero.time")}
      </Reveal>
      <Reveal as="p" trigger="intro" variant="bloom" duration={1.1} delay={0.92} className="text-base font-bold box-border caret-transparent tracking-[1.6px] ltr:pl-[1.6px] tab:ltr:pl-[15px] leading-5 min-h-[auto] min-w-[auto] outline-[3px] uppercase mt-1.5 tab:text-lg tab:tracking-[4.5px] tab:leading-7">
        {t("hero.inShaaAllah")}
      </Reveal>
    </div>
  );
};
