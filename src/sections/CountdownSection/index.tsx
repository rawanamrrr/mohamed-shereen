import { useEffect, useRef, useState } from "react";
import monogram from "@/assets/monogram-ms.webp";
import { ConfettiBurst } from "@/components/ConfettiBurst";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import { CountdownGrid } from "@/sections/CountdownSection/components/CountdownGrid";
import { INTRO_FINISHED_EVENT } from "@/sections/HeroSection/components/HeroVideo";

export const CountdownSection = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [introDone, setIntroDone] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const onIntroDone = () => setIntroDone(true);
    window.addEventListener(INTRO_FINISHED_EVENT, onIntroDone);
    return () => window.removeEventListener(INTRO_FINISHED_EVENT, onIntroDone);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#5B2D39] box-border caret-transparent outline-[3px] overflow-hidden px-6 py-20 md:px-12 md:py-32"
    >
      <ConfettiBurst active={introDone && inView} />
      <div className="box-border caret-transparent max-w-4xl outline-[3px] text-center mx-auto px-4">
        <Reveal variant="scale">
          <img
            src={monogram}
            alt="M & S"
            className="animate-soft-glow box-border caret-transparent max-w-full outline-[3px] w-32 mb-4 mx-auto md:w-40"
          />
        </Reveal>
        <Reveal>
          <h2 className="text-[#FAF6F2] text-4xl box-border caret-transparent leading-10 outline-[3px] mb-3 font-classic_script_mn md:text-6xl md:leading-[60px]">
            {t("count.title")}
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-[#F0CFD4]/80 text-sm box-border caret-transparent tracking-[1.4px] leading-5 outline-[3px] uppercase mb-8 md:mb-12">
            {t("count.subtitle")}
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <CountdownGrid />
        </Reveal>
        <p className="text-[#F0CFD4]/80 text-sm box-border caret-transparent tracking-[1.4px] leading-5 outline-[3px] uppercase mt-8">
          {t("hero.date")}
        </p>
      </div>
    </section>
  );
};
