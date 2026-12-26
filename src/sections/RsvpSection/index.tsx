import { useState, type FormEvent } from "react";
import envelopeOpen from "@/assets/envelope-open.webp";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";

const ENVELOPE_CLOSED =
  "https://c.animaapp.com/gADq8Fnr99KwOlxflEtgjg/assets/rsvp-envelope-cerrado.png";
const OPEN_MS = 700;

type Answer = "yes" | "no";

const labelClass =
  "mb-3 block font-span text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7A4250]";
const inputClass =
  "w-full border border-[#5B2D39]/30 bg-[#FFFDFB]/60 px-4 py-3 text-center font-span text-base text-[#5B2D39] placeholder:text-[#7A4250]/45 focus:border-[#5B2D39]/75 focus:outline-none";

const Radio = ({
  name,
  value,
  checked,
  onChange,
  children,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  children: string;
}) => (
  <label className="flex cursor-pointer items-center justify-center gap-3 py-1.5 font-span text-base text-[#5B2D39]">
    <input
      type="radio"
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
      className="peer sr-only"
    />
    <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#5B2D39]/50 peer-checked:border-[#5B2D39] peer-focus-visible:ring-2 peer-focus-visible:ring-[#5B2D39]/40 [&>span]:peer-checked:opacity-100">
      <span className="h-1.5 w-1.5 rounded-full bg-[#5B2D39] opacity-0 transition-opacity" />
    </span>
    {children}
  </label>
);

export const RsvpSection = () => {
  const { t, lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<Answer>("yes");
  const [plusOne, setPlusOne] = useState<Answer>("no");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const coming = attending === "yes";

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(t("rsvp.nameRequired"));
      return;
    }
    setError("");
    setSending(true);
    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          attending,
          guests: coming ? (plusOne === "yes" ? "2" : "1") : "0",
          message: message.trim(),
        }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error || t("rsvp.error"));
      }
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("rsvp.error"));
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="rsvp" className="relative z-10 box-border bg-[#F7E8EB]">
      {/* Soft gradient fade from #FAF6F2 at top into blush #F7E8EB */}
      <div
        aria-hidden="true"
        className="h-14 md:h-20"
        style={{
          background: "linear-gradient(to bottom, #FAF6F2 0%, #F7E8EB 100%)",
        }}
      />

      <div className="px-6 pb-20 pt-8 md:pb-28 md:pt-12">
        <div className="mx-auto max-w-2xl">
          <Reveal variant="down">
            <div className="mb-10 flex flex-col items-center text-center">
              <h2 className="font-classic_script_mn text-5xl leading-[48px] text-[#5B2D39] md:text-7xl md:leading-[72px]">
                {t("hero.rsvp")}
              </h2>
              <p className="mt-4 max-w-md font-span text-[15px] leading-[24.375px] text-[#7A4250]">
                {t("rsvp.intro")}
              </p>
            </div>
          </Reveal>

          <Reveal variant="scale" delay={0.1}>
            <button
              type="button"
              aria-label={open ? t("rsvp.closeEnv") : t("rsvp.openEnv")}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="relative mx-auto mb-10 block aspect-square w-[260px] cursor-pointer bg-transparent p-0 text-center md:w-[340px]"
              style={{ WebkitTapHighlightColor: "transparent" }}
            >
              <img
                src={ENVELOPE_CLOSED}
                alt=""
                draggable={false}
                className="absolute inset-0 h-full w-full object-contain object-bottom transition-opacity duration-500"
                style={{ opacity: open ? 0 : 1 }}
              />
              <img
                src={envelopeOpen}
                alt=""
                draggable={false}
                className="absolute inset-0 h-full w-full object-contain object-bottom transition-opacity duration-500"
                style={{ opacity: open ? 1 : 0 }}
              />
              <span
                className="absolute inset-x-0 -bottom-7 block font-span text-[11px] font-light uppercase leading-[15.5px] tracking-[3.2px] text-[#7A4250] transition-opacity duration-300"
                style={{ opacity: open ? 0 : 1 }}
              >
                {t("rsvp.tapOpen")}
              </span>
            </button>
          </Reveal>

          {/* The form unfolds below the envelope once it is open. */}
          <div
            className="grid"
            style={{
              gridTemplateRows: open ? "1fr" : "0fr",
              opacity: open ? 1 : 0,
              visibility: open ? "visible" : "hidden",
              transition: `grid-template-rows ${OPEN_MS}ms ease-in-out, opacity ${OPEN_MS}ms ease-in-out, visibility 0s linear ${open ? 0 : OPEN_MS}ms`,
            }}
          >
            <div className="overflow-hidden">
              {done ? (
                <div className="mx-auto max-w-md py-10 text-center">
                  <p className="font-span text-3xl text-[#5B2D39]">
                    {coming
                      ? `${t("rsvp.thankYouYes")} ${name.trim()}.`
                      : `${t("rsvp.thankYouNo")} ${name.trim()}.`}
                  </p>
                  <p className="mt-3 font-span text-[14px] font-light text-[#7A4250]">
                    {coming ? t("rsvp.cantWait") : t("rsvp.missed")}
                  </p>
                </div>
              ) : (
                <form onSubmit={submit} className="mx-auto max-w-md text-center" noValidate>
                  <div className="mb-8">
                    <label htmlFor="rsvp-name" className={labelClass}>
                      {t("rsvp.yourName")}
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t("rsvp.fullNamePh")}
                      autoComplete="name"
                      maxLength={100}
                      className={inputClass}
                    />
                  </div>

                  <fieldset className="mb-8">
                    <legend className={`${labelClass} mx-auto`}>{t("rsvp.willAttend")}</legend>
                    <Radio name="attending" value="yes" checked={coming} onChange={() => setAttending("yes")}>
                      {t("rsvp.joyfully")}
                    </Radio>
                    <Radio name="attending" value="no" checked={!coming} onChange={() => setAttending("no")}>
                      {t("rsvp.regretfully")}
                    </Radio>
                  </fieldset>

                  {coming && (
                    <fieldset className="mb-8">
                      <legend className={`${labelClass} mx-auto`}>{t("rsvp.plusOneQ")}</legend>
                      <Radio
                        name="plusOne"
                        value="yes"
                        checked={plusOne === "yes"}
                        onChange={() => setPlusOne("yes")}
                      >
                        {t("rsvp.plusOneYes")}
                      </Radio>
                      <Radio
                        name="plusOne"
                        value="no"
                        checked={plusOne === "no"}
                        onChange={() => setPlusOne("no")}
                      >
                        {t("rsvp.plusOneNo")}
                      </Radio>
                    </fieldset>
                  )}

                  <div className="mb-8">
                    <label htmlFor="rsvp-message" className={labelClass}>
                      {t("rsvp.leaveMessage")}
                    </label>
                    <textarea
                      id="rsvp-message"
                      rows={5}
                      maxLength={500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t("rsvp.couplePh")}
                      className={`${inputClass} resize-none ${lang === "ar" ? "!text-right" : "!text-left"}`}
                    />
                  </div>

                  {error && (
                    <p role="alert" className="mb-4 font-span text-[13px] text-[#681F31]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex cursor-pointer flex-col items-center bg-transparent p-0 text-[#5B2D39] transition-opacity hover:opacity-80 disabled:opacity-60"
                  >
                    <span className="relative block border border-[#5B2D39]/45 p-[3px]">
                      <span className="block border border-[#5B2D39]/25 bg-[#FFFDFB]/40 px-10 py-3">
                        <span className="block font-span text-[11px] font-medium uppercase leading-[15.5px] tracking-[3.2px]">
                          {sending ? t("rsvp.sending") : t("rsvp.sendBtn")}
                        </span>
                      </span>
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Soft gradient fade from blush #F7E8EB into #FAF6F2 before Footer */}
      <div
        aria-hidden="true"
        className="h-14 md:h-20"
        style={{
          background: "linear-gradient(to bottom, #F7E8EB 0%, #FAF6F2 100%)",
        }}
      />
    </section>
  );
};
