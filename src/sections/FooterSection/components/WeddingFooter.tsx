import { Heart } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import { HeroName } from "@/sections/HeroSection/components/HeroName";
import footerVenue from "@/assets/venue-alexandria-wide.webp";

export const WeddingFooter = () => {
  const { t, lang } = useLanguage();
  return (
    <footer
      className="relative bg-cover bg-bottom box-border caret-transparent flex flex-col justify-start min-h-[560px] md:min-h-[max(820px,85vw)] outline-[3px] text-center"
      style={{ backgroundImage: `url(${footerVenue})` }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 md:h-40"
        style={{ background: "linear-gradient(to bottom, #FAF6F2, transparent)" }}
      ></div>
      <Reveal variant="down">
        <div className="items-center box-border caret-transparent flex flex-col min-h-[auto] min-w-[auto] pt-6 px-4 text-[#5B2D39]">
          <p className="font-span text-2xl italic leading-relaxed text-[#5B2D39] md:text-4xl">
            {t("footer.cantWait")}
          </p>

          <div className="my-5 flex items-center justify-center gap-5" aria-hidden="true">
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-[#5B2D39]/60 to-[#5B2D39]" />
            <Heart
              size={20}
              fill="#681F31"
              className="animate-pulse text-[#681F31]"
            />
            <div className="h-px w-20 bg-gradient-to-l from-transparent via-[#5B2D39]/60 to-[#5B2D39]" />
          </div>

          <img
            src="https://c.animaapp.com/sYECYRLIChBJxO67a5WNpw/assets/rings-illustration-tO3OeALU.png"
            alt="Rings"
            className="box-border caret-transparent max-w-full w-20 mb-2 mx-auto md:w-24"
          />
          {/* Same lettering and colour as the names in the hero. */}
          {lang === "en" ? (
            <p className="my-4 flex items-end justify-center gap-[0.22em] text-[min(44px,11.2vw)] text-[#490b1b] md:my-6 md:text-7xl">
              <HeroName shape="first" label={t("names.first")} />
              <span className="mb-[0.12em] text-[0.55em]">
                <HeroName shape="amp" label={t("names.and")} />
              </span>
              <HeroName shape="second" label={t("names.second")} />
            </p>
          ) : (
            <p className="my-2 font-names text-5xl leading-[1.7] text-[#490b1b] md:text-7xl md:leading-[1.7]">
              {t("names.first")} <span className="mx-[0.35em] text-[0.55em]">{t("names.and")}</span> {t("names.second")}
            </p>
          )}
          <p className="text-sm box-border caret-transparent tracking-[0.35px] leading-5 text-[#7A4250]">
            {t("hero.date")}
          </p>
        </div>
      </Reveal>
    </footer>
  );
};
