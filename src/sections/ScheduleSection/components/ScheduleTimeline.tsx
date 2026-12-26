import { Heart, Music, PartyPopper, Utensils } from "lucide-react";
import { useLanguage, type TranslationKey } from "@/i18n";
import { ScheduleItem } from "@/sections/ScheduleSection/components/ScheduleItem";

const items: { icon: typeof Heart; key: string }[] = [
  { icon: Heart, key: "katb" },
  { icon: Music, key: "party1" },
  { icon: Utensils, key: "buffet" },
  { icon: PartyPopper, key: "party2" },
];

export const ScheduleTimeline = () => {
  const { t, lang } = useLanguage();
  const isRTL = lang === "ar";

  return (
    <div className="relative mx-auto max-w-2xl px-4">
      {/* Center vertical timeline line */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 top-0 w-[1px] -translate-x-1/2 bg-[#5B2D39]/25"
      />

      <ul className="relative flex flex-col">
        {items.map(({ icon: Icon, key }, index) => {
          const textOnLeft = (index % 2 === 1) !== isRTL;
          return (
            <ScheduleItem
              key={key}
              delay={Math.min(index * 0.1, 0.4)}
              textOnLeft={textOnLeft}
              icon={<Icon size={22} strokeWidth={1.75} />}
              time={t(`sch.${key}Time` as TranslationKey)}
              title={t(`sch.${key}` as TranslationKey)}
              description={t(`sch.${key}Desc` as TranslationKey)}
            />
          );
        })}
      </ul>
    </div>
  );
};
