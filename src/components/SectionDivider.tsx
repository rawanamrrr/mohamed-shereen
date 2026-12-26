import { Clock, Heart, Info, Mail, MapPin } from "lucide-react";

export type SectionDividerVariant = "venue" | "timeline" | "rsvp" | "dress" | "heart";

const ICONS: Record<SectionDividerVariant, typeof Heart> = {
  venue: MapPin,
  timeline: Clock,
  rsvp: Mail,
  dress: Info,
  heart: Heart,
};

export const SectionDivider = ({ variant = "heart" }: { variant?: SectionDividerVariant }) => {
  const Icon = ICONS[variant];

  return (
    <div aria-hidden="true" className="bg-[#FAF6F2] px-4 py-6 md:py-8">
      <div className="mx-auto flex max-w-4xl items-center justify-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#5B2D39]/25 to-transparent" />
        <div className="relative flex h-7 w-7 items-center justify-center">
          <div className="absolute inset-0 rotate-45 rounded-[2px] border border-[#5B2D39]/30 bg-transparent" />
          <div className="absolute inset-0 rotate-45 rounded-[2px] bg-[#E8B8C0]/30 blur-[2px]" />
          <Icon size={13} strokeWidth={1.75} className="relative z-10 text-[#5B2D39]/75" />
        </div>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#5B2D39]/25 to-transparent" />
      </div>
    </div>
  );
};
