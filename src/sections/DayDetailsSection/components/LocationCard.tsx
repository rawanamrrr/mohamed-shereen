import { Clock, ExternalLink, MapPin } from "lucide-react";
import { useLanguage } from "@/i18n";

const GOOGLE_MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Hilton+Alexandria+Corniche";

export const LocationCard = () => {
  const { t } = useLanguage();

  return (
    <div className="group mx-auto w-full rounded-2xl border-2 border-[#4A2236]/20 bg-[#FFFDFB] font-span p-4 pb-6 text-center shadow-lg transition-transform duration-300 hover:scale-[1.01]">
      <div className="relative mb-5 overflow-hidden rounded-xl border border-[#4A2236]/15">
        <iframe
          title="Hilton Alexandria Corniche"
          src="https://www.google.com/maps?q=Hilton+Alexandria+Corniche,+Alexandria,+Egypt&z=16&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-56 w-full border-0 md:h-64"
        ></iframe>
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#E8B8C0]/40 bg-[#4A2236]/90 px-4 py-1.5 text-xs text-[#FAF6F2] shadow-md backdrop-blur-sm transition-colors hover:bg-[#5D2C43]"
        >
          <MapPin size={13} />
          <span>{t("venue.tapMap")}</span>
          <ExternalLink size={12} />
        </a>
      </div>

      <h3 className="mb-1 text-xl leading-7 text-[#4A2236]">{t("venue.name")}</h3>
      <p className="mb-2 text-sm leading-6 text-[#6E3852]">{t("venue.address")}</p>
      <p className="flex items-center justify-center gap-2 text-sm text-[#6E3852]">
        <Clock size={14} className="text-[#546835]" />
        <span>{t("loc.hours")}</span>
      </p>
    </div>
  );
};
