import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import champagne from "@/assets/champagne.png";
import { ScheduleTimeline } from "@/sections/ScheduleSection/components/ScheduleTimeline";

export const ScheduleSection = () => {
  const { t } = useLanguage();
  return (
    <section className="box-border overflow-hidden bg-[#FAF6F2] py-16 md:py-24">
      <Reveal variant="down">
        <div className="mx-auto mb-14 max-w-screen-lg px-6 text-center">
          <h2 className="mb-3 font-classic_script_mn text-5xl leading-[48px] text-[#4A2236] md:text-6xl md:leading-[60px]">
            {t("sch.title")}
          </h2>
          <p className="font-span text-sm uppercase leading-5 tracking-[2px] text-[#6E3852]">
            {t("hero.date")}
          </p>
        </div>
      </Reveal>

      <ScheduleTimeline />

      <Reveal variant="scale" delay={0.15}>
        <div className="mx-auto mt-10 flex justify-center px-6">
          <img
            src={champagne}
            alt=""
            className="w-20 opacity-85 md:w-24"
          />
        </div>
      </Reveal>
    </section>
  );
};
