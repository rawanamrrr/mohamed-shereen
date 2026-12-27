import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n";
import { INTRO_FAMILIES_EVENT } from "@/sections/HeroSection/components/HeroVideo";

export const LanguageSelector = () => {
  const { lang, setLang, t } = useLanguage();
  // Hidden on the closed envelope; appears with the first hero text (the families).
  // z-[75]: during the intro the hero itself sits at z-[70].
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const show = () => setVisible(true);
    window.addEventListener(INTRO_FAMILIES_EVENT, show);
    return () => window.removeEventListener(INTRO_FAMILIES_EVENT, show);
  }, []);

  return (
    <div
      dir="ltr"
      role="group"
      aria-label={t("lang.switchTo")}
      className={`fixed top-4 right-4 z-[75] transition-opacity duration-700 delay-200 ${visible ? "opacity-100" : "pointer-events-none opacity-0"} flex overflow-hidden rounded-full bg-[#5B2D39]/95 text-xs font-black text-[#FAF6F2] shadow-lg backdrop-blur-sm`}
    >
      {(["en", "ar"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`px-3 py-2 tracking-widest transition-colors ${
            lang === code ? "bg-[#FAF6F2] text-[#5B2D39]" : "bg-transparent"
          }`}
        >
          {code === "en" ? "EN" : "عربي"}
        </button>
      ))}
    </div>
  );
};
