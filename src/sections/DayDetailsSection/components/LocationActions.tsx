import { CalendarDays, MapPin } from "lucide-react";
import { useLanguage } from "@/i18n";

const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Hilton+Alexandria+Corniche";
// .ics file: opens in the phone's own calendar app (Apple Calendar, Samsung, etc.).
// Times are in UTC: 2:00-7:30 PM Egypt time (UTC+2) on Friday 8 Jan 2027.
const CRLF = String.fromCharCode(13, 10);
const icsLines = [
  "BEGIN:VCALENDAR",
  "VERSION:2.0",
  "PRODID:-//Wedding//EN",
  "CALSCALE:GREGORIAN",
  "BEGIN:VEVENT",
  "UID:wedding-mohamed-shereen-20270108@invitation",
  "DTSTAMP:20261223T000000Z",
  "DTSTART:20270108T120000Z",
  "DTEND:20270108T173000Z",
  "SUMMARY:Wedding - Mohamed & Shereen",
  "LOCATION:Hilton Alexandria Corniche - 544 El Geish Road, Alexandria, Egypt",
  "BEGIN:VALARM",
  "TRIGGER:-P1D",
  "ACTION:DISPLAY",
  "DESCRIPTION:Wedding tomorrow",
  "END:VALARM",
  "END:VEVENT",
  "END:VCALENDAR",
];
const calendarUrl = "data:text/calendar;charset=utf-8," + encodeURIComponent(icsLines.join(CRLF));

const buttonClass =
  "font-span flex w-full items-center justify-center gap-2 rounded-md border border-[#4A2236]/15 bg-[#F1E7E9] px-4 py-2.5 text-sm text-[#4A2236] transition-colors hover:bg-[#E8D8DC]";

export const LocationActions = () => {
  const { t } = useLanguage();

  return (
    <div className="mx-auto mt-4 flex w-full max-w-md flex-col gap-3">
      <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={buttonClass}>
        <MapPin size={16} />
        {t("loc.maps")}
      </a>
      <a href={calendarUrl} download="wedding.ics" className={buttonClass}>
        <CalendarDays size={16} />
        {t("loc.calendar")}
      </a>
    </div>
  );
};
