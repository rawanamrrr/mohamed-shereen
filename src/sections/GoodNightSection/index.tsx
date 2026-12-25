import babyIcon from "@/assets/baby-sleeping.webp";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";

export const GoodNightSection = () => {
  const { t, lang } = useLanguage();

  return (
    <section className="relative box-border w-full bg-[#FAF6F2] px-6 py-36 md:py-56">
      <img
        src="https://c.animaapp.com/gADq8Fnr99KwOlxflEtgjg/assets/transport-nacre-bg.png"
        alt=""
        className="pointer-events-none absolute inset-0 z-0 h-full w-full max-w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-20"
        style={{ background: "linear-gradient(to bottom, #FAF6F2, transparent)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-20"
        style={{ background: "linear-gradient(to top, #FAF6F2, transparent)" }}
      />

      <Reveal variant="scale">
        <div className="relative z-[1] mx-auto max-w-[340px] bg-[url('https://motherofpearl.thedigitalyes.com/__l5e/assets-v1/52d29df6-7256-45ed-9a6c-da77faa33886/transport-paper-card.png')] bg-cover bg-center px-8 py-14 text-center shadow-[rgba(74,34,54,0.35)_0px_10px_30px_-12px] md:max-w-md md:px-12 md:py-16">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-white/50"></div>
          <div
            aria-hidden="true"
            className="mx-auto aspect-[400/388] w-32 max-w-full bg-[#4A2236] opacity-90 md:w-40"
            style={{
              WebkitMask: `url(${babyIcon}) center / contain no-repeat`,
              mask: `url(${babyIcon}) center / contain no-repeat`,
            }}
          />
          <h2 className="mt-10 font-span text-4xl leading-tight text-[#4A2236] md:text-6xl">
            {t("note.title")}
          </h2>
          <p
            className={`mx-auto mt-5 max-w-[280px] text-balance leading-[1.15] text-[#4A2236] md:max-w-[340px] ${
              lang === "ar"
                ? "font-names text-4xl md:text-5xl"
                : "font-monsieur_la_doulaise_local text-5xl md:text-7xl"
            }`}
          >
            {t("note.baby")}
          </p>
        </div>
      </Reveal>
    </section>
  );
};
