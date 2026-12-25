import { Heart } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import footerVenue from "@/assets/venue-alexandria-wide.webp";

export const WeddingFooter = () => {
  const { t } = useLanguage();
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
        <div className="items-center box-border caret-transparent flex flex-col min-h-[auto] min-w-[auto] pt-6 px-4 text-[#4A2236]">
          <p className="font-span text-2xl italic leading-relaxed text-[#4A2236] md:text-4xl">
            {t("footer.cantWait")}
          </p>

          <div className="my-5 flex items-center justify-center gap-5" aria-hidden="true">
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-[#4A2236]/60 to-[#4A2236]" />
            <Heart
              size={20}
              fill="#681F31"
              className="animate-pulse text-[#681F31]"
            />
            <div className="h-px w-20 bg-gradient-to-l from-transparent via-[#4A2236]/60 to-[#4A2236]" />
          </div>

          <img
            src="https://c.animaapp.com/sYECYRLIChBJxO67a5WNpw/assets/rings-illustration-tO3OeALU.png"
            alt="Rings"
            className="box-border caret-transparent max-w-full w-20 mb-2 mx-auto md:w-24"
          />
          <p className="text-3xl box-border caret-transparent leading-9 mt-1 mb-1 font-names">
            {t("names.first")} {t("names.and")} {t("names.second")}
          </p>
          <p className="text-sm box-border caret-transparent tracking-[0.35px] leading-5 text-[#6E3852]">
            {t("hero.date")}
          </p>
        </div>
      </Reveal>
    </footer>
  );
};
