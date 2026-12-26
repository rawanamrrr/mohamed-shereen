import { useEffect, useRef, useState } from "react";
import { INTRO_FAMILIES_EVENT } from "@/sections/HeroSection/components/HeroVideo";

const EMBED_URL =
  "https://www.google.com/maps?q=Hilton+Alexandria+Corniche,+Alexandria,+Egypt&z=16&output=embed";
const LOAD_AFTER = 1500; // ms after the envelope is open, so the opening stays smooth
const SETTLE = 900; // ms for Google to draw its streets once the map is on screen

// Google's map is a heavy page of its own. It is fetched early, while the names are
// showing, and a light drawing of the same spot fills the box until it is ready.
export const VenueMap = ({ href }: { href: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [seen, setSeen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let id = 0;
    const start = () => {
      id = window.setTimeout(() => setLoad(true), LOAD_AFTER);
    };
    window.addEventListener(INTRO_FAMILIES_EVENT, start);

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setLoad(true);
      setSeen(true);
      observer.disconnect();
    });
    if (ref.current) observer.observe(ref.current);

    return () => {
      window.clearTimeout(id);
      window.removeEventListener(INTRO_FAMILIES_EVENT, start);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!loaded || !seen) return;
    const id = window.setTimeout(() => setReady(true), SETTLE);
    return () => window.clearTimeout(id);
  }, [loaded, seen]);

  return (
    <div ref={ref} className="relative h-56 w-full md:h-64">
      <a href={href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
        <MapDrawing />
      </a>
      {load && (
        <iframe
          title="Hilton Alexandria Corniche"
          src={EMBED_URL}
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setLoaded(true)}
          className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-500 ${
            ready ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        ></iframe>
      )}
    </div>
  );
};

// The corniche at the hotel, in the same colours and position as Google's map.
const MapDrawing = () => (
  <svg viewBox="0 0 402 280" preserveAspectRatio="xMidYMid slice" className="block h-full w-full">
    <rect width="402" height="280" fill="#F5F5F7" />
    <path d="M0 0H322C262 34 208 66 160 104C112 144 80 200 58 280H0Z" fill="#8FDAEE" />
    <g fill="none" stroke="#DDE2EA" strokeWidth="7" strokeLinecap="round">
      <path d="M402 62C330 92 262 134 214 182S150 250 138 280" />
      <path d="M402 150C346 160 296 190 262 226S224 268 220 280" />
      <path d="M186 118L262 226M238 84L330 172M296 48L402 150M136 172L220 280M330 172L402 262" />
    </g>
    <path
      d="M346 -4C280 34 220 72 172 112C122 154 92 206 72 284"
      fill="none"
      stroke="#93A9C4"
      strokeWidth="15"
    />
    <path
      d="M205 143C205 128 189 121 189 105A16 16 0 0 1 221 105C221 121 205 128 205 143Z"
      fill="#EA4335"
      stroke="#B31412"
    />
    <circle cx="205" cy="105" r="5.5" fill="#B31412" />
  </svg>
);
