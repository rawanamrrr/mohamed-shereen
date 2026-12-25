import { useLanguage } from "@/i18n";

const PALETTE = [
  { hex: "#FAF6F2", name: "Off-White", border: true },
  { hex: "#E8B8C0", name: "Blush Pink", border: false },
  { hex: "#6A7F45", name: "Sage Green", border: false },
  { hex: "#681F31", name: "Burgundy", border: false },
  { hex: "#4A2236", name: "Deep Plum", border: false },
];

export const DressCodeCard = () => {
  const { t } = useLanguage();
  return (
    <div className="box-border caret-transparent outline-[3px] text-center">
      <img
        src="https://c.animaapp.com/sYECYRLIChBJxO67a5WNpw/assets/dress-code-illustration-sBv8miCU.png"
        alt="Dress code illustration"
        className="relative box-border caret-transparent max-w-full outline-[3px] w-full z-10 -mb-8"
      />
      <div className="relative rounded-[32px] border-2 border-[#4A2236]/20 bg-[#FFFDFB] px-8 pb-9 pt-12 text-[#4A2236] shadow-[0_8px_30px_-6px_rgba(74,34,54,0.1)] z-0">
        {/* Decorative top bow/flourish inspired by ornamental frame */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 24"
          className="mx-auto mb-4 h-5 w-28 text-[#4A2236]/60"
          fill="none"
        >
          <path
            d="M10 12 H45 M75 12 H110"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            d="M60 12 C52 4, 42 8, 48 14 C52 18, 58 14, 60 12 C62 14, 68 18, 72 14 C78 8, 68 4, 60 12 Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>

        <p className="font-span text-sm font-semibold uppercase tracking-[2.4px] text-[#6E3852]">
          {t("dress.attire")}
        </p>

        {/* Diamond separator */}
        <div className="my-4 flex justify-center" aria-hidden="true">
          <div className="relative h-4 w-4">
            <div className="absolute inset-0 rotate-45 rounded-[2px] border border-[#4A2236]/35" />
            <div className="absolute inset-0 rotate-45 rounded-[2px] bg-[#E8B8C0]/40 blur-[2px]" />
          </div>
        </div>

        <p className="text-lg leading-[28px] text-[#4A2236]">
          {t("dress.desc")}
        </p>

        <div className="mt-6 border-t border-[#4A2236]/10 pt-5">
          <p className="mb-3 text-xs uppercase tracking-[2px] text-[#6E3852]">
            {t("dress.palette")}
          </p>
          <div className="flex items-center justify-center gap-3">
            {PALETTE.map((swatch) => (
              <span
                key={swatch.hex}
                title={swatch.name}
                aria-label={swatch.name}
                className={`h-8 w-8 rounded-full shadow-sm ${swatch.border ? "border border-[#4A2236]/20" : ""}`}
                style={{ backgroundColor: swatch.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
