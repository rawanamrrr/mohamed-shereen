import { Reveal } from "@/components/Reveal";
import type { ReactNode } from "react";

export type ScheduleItemProps = {
  icon: ReactNode;
  time: string;
  title: string;
  description: string;
  textOnLeft: boolean;
  delay?: number;
};

export const ScheduleItem = ({
  icon,
  time,
  title,
  description,
  textOnLeft,
  delay,
}: ScheduleItemProps) => {
  const textBlock = (
    <div className="flex flex-col items-center px-3 text-center">
      <span
        dir="ltr"
        className="mb-1.5 rounded-full bg-[#5B2D39] px-3 py-0.5 font-span text-xs font-semibold tracking-wider text-[#FAF6F2]"
      >
        {time}
      </span>
      <h3 className="font-span text-base font-bold uppercase tracking-[1.4px] text-[#5B2D39] md:text-lg">
        {title}
      </h3>
      <p className="mt-1 max-w-[180px] text-xs leading-relaxed text-[#7A4250] md:text-sm">
        {description}
      </p>
    </div>
  );

  const iconBlock = (
    <div className="flex items-center justify-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#5B2D39]/20 bg-[#FFFDFB] text-[#546835] shadow-sm md:h-16 md:w-16">
        {icon}
      </span>
    </div>
  );

  return (
    <li className="relative grid grid-cols-2 items-center py-6 md:py-8">
      {/* Horizontal tick mark on center line */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[1px] w-4 -translate-x-1/2 -translate-y-1/2 bg-[#5B2D39]/30 md:w-6"
      />

      <Reveal variant="down" delay={delay} className="flex justify-center">
        {textOnLeft ? textBlock : iconBlock}
      </Reveal>

      <Reveal variant="down" delay={delay} className="flex justify-center">
        {!textOnLeft ? textBlock : iconBlock}
      </Reveal>
    </li>
  );
};
