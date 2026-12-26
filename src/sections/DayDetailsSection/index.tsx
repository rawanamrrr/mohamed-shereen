import { Reveal } from "@/components/Reveal";
import { SectionDivider } from "@/components/SectionDivider";
import { useLanguage } from "@/i18n";
import { LocationCard } from "@/sections/DayDetailsSection/components/LocationCard";
import { LocationActions } from "@/sections/DayDetailsSection/components/LocationActions";

export const DayDetailsSection = () => {
  const { t } = useLanguage();
  return (
    <section>
      {/* Blend in: eases the countdown's envelope colour into warm off-white. */}
      <div
        aria-hidden="true"
        className="-mt-px h-24 md:h-36"
        style={{
          background:
            "linear-gradient(to bottom, #5B2D39 0%, #7C4A56 25%, #AE828A 55%, #DFCACE 80%, #FAF6F2 100%)",
        }}
      ></div>

      <SectionDivider variant="venue" />

      <div className="px-4 pb-12 pt-4 md:pb-20">
        <Reveal variant="down">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <p className="mb-4 font-span text-xs uppercase tracking-[3.5px] text-[#7A4250] md:text-sm">
              {t("venue.subtitle")}
            </p>
            <h2 className="mb-3 font-span text-4xl leading-tight text-[#5B2D39] md:text-6xl">
              {t("venue.name")}
            </h2>
            <p className="font-span text-xs uppercase tracking-[2.4px] text-[#7A4250]/85 md:text-sm">
              {t("venue.address")}
            </p>
            <p className="mt-4 font-span text-xl italic text-[#5B2D39] md:text-2xl">
              {t("hero.date")} · {t("loc.hours")}
            </p>
          </div>
        </Reveal>

        <div className="mx-auto flex w-full max-w-xl flex-col">
          <Reveal variant="scale" delay={0.1}>
            <LocationCard />
          </Reveal>
          <Reveal variant="down" delay={0.2}>
            <LocationActions />
          </Reveal>
        </div>
      </div>
    </section>
  );
};
