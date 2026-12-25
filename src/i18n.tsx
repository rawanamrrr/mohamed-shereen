import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ar";

// Add new keys here and use them with t("key") in any component.
const translations = {
  en: {
    "hero.weAreGettingMarried": "We are getting married",
    "hero.inShaaAllah": "Insha’Allah",
    "hero.rsvp": "Confirm your attendance",
    "overlay.tapToOpen": "Tap to open",
    "lang.switchTo": "Switch language",
    "count.days": "Days",
    "count.hours": "Hours",
    "count.minutes": "Minutes",
    "count.seconds": "Seconds",
    "count.title": "Countdown",
    "count.subtitle": "To the most special day of our lives",
    "day.title": "Day details",
    "day.subtitle": "Everything you need to know",
    "loc.title": "Location",
    "loc.maps": "Open in Maps",
    "loc.calendar": "Add to calendar",
    "sch.title": "Schedule of the day",
    "sch.subtitle": "What we have planned for you",
    "dress.title": "Dress Code",
    "dress.desc": "Your best outfit, your best moves, your best excuse to celebrate.",
    "dress.palette": "Our Wedding Palette",
    "acc.title": "Accommodation",
    "acc.subtitle": "Where to stay",
    "acc.optA": "Option A",
    "acc.optB": "Option B",
    "acc.locA": " Port Andratx · coast, seaside atmosphere",
    "acc.locB": " Inland Mallorca · 10 min from the wedding",
    "acc.aPre": "Type: ",
    "acc.aBold": "Aparthotel",
    "acc.aSuf": " (usually cheaper). There are apartments for 2 and for 4 people.",
    "acc.bPre": "Prettier and ",
    "acc.bBold": "with a pool",
    "tr.title": "Transport",
    "tr.subtitle": "How to get there",
    "tr.before": "We will provide a",
    "tr.bus": "round-trip bus",
    "tr.after": "so you don't have to worry about transportation.",
    "gift.title": "Gifts",
    "gift.subtitle": "A gift with love",
    "gift.desc": "Your presence is our greatest gift. For those who wish to give us a gift, you can do so in the following ways:",
    "gift.envelope": "Envelope",
    "gift.preferred": "preferred",
    "gift.bank": "Bank transfer",
    "credit.madeBy": "Made with love by",
    "rsvp.subtitle": "We hope to have you with us",
    "rsvp.attend": "Will you attend? *",
    "rsvp.yes": "Yes, I will attend",
    "rsvp.no": "No, I can't attend",
    "rsvp.name": "Full name *",
    "names.and": "&",
    "rsvp.namePh": "Your name",
    "rsvp.guests": "Number of guests (including you)",
    "rsvp.message": "Message for the couple (optional)",
    "rsvp.messagePh": "Write a few words...",
    "rsvp.send": "Send confirmation",
    "rsvp.thanks": "Thank you! We have received your confirmation.",
    "rsvp.sending": "Sending...",
    "rsvp.error": "Something went wrong. Please try again.",
    "rsvp.written": "Written message",
    "rsvp.drawn": "Handwritten message",
    "rsvp.undo": "Undo",
    "rsvp.clear": "Clear",
    "rsvp.penColor": "Pen color",
    "names.first": "Mohamed",
    "names.second": "Shereen",
    "hero.date": "Friday, January 8, 2027",
    "hero.time": "2:30 PM",
    "loc.hours": "Friday, Starts at 2:00 PM",
    "venue.name": "Hilton Alexandria Corniche",
    "venue.address": "544 El Geish Road, Sidi Bishr, Alexandria",
    "venue.subtitle": "The celebration will take place at",
    "venue.tapMap": "Tap to open in Google Maps",
    "dress.attire": "Formal · Elegant Attire",
    "footer.cantWait": "We can't wait to celebrate with you",
    "note.title": "A Little Note",
    "note.baby": "“Wish your babies a good night”",
    "rsvp.intro": "Nothing would make us happier than celebrating this day surrounded by our favourite people. Please let us know whether you'll be able to join us.",
    "rsvp.tapOpen": "Tap to open",
    "rsvp.closeEnv": "Close the RSVP envelope",
    "rsvp.openEnv": "Open the RSVP envelope",
    "rsvp.yourName": "Your name",
    "rsvp.fullNamePh": "Your full name",
    "rsvp.willAttend": "Will you be attending?",
    "rsvp.joyfully": "Joyfully accepts",
    "rsvp.regretfully": "Unfortunately can't make it",
    "rsvp.plusOneQ": "Will you be bringing a +1?",
    "rsvp.plusOneYes": "Yes, with pleasure",
    "rsvp.plusOneNo": "Just me",
    "rsvp.leaveMessage": "Leave a message for the couple",
    "rsvp.couplePh": "Write a few words for Mohamed & Shereen, a wish, a memory, anything you like...",
    "rsvp.nameRequired": "Please tell us your name.",
    "rsvp.sendBtn": "Send RSVP",
    "rsvp.thankYouYes": "Thank you,",
    "rsvp.thankYouNo": "Thank you for letting us know,",
    "rsvp.cantWait": "We can't wait to celebrate with you.",
    "rsvp.missed": "You will be missed.",
    "sch.katb": "Katb Ktab",
    "sch.katbDesc": "The signing of the marriage contract",
    "sch.katbTime": "2:00 PM - 3:00 PM",
    "sch.party1": "Party",
    "sch.party1Desc": "Music, dancing and celebration",
    "sch.party1Time": "3:00 PM - 5:00 PM",
    "sch.buffet": "Buffet",
    "sch.buffetDesc": "Dinner is served",
    "sch.buffetTime": "5:00 PM - 6:00 PM",
    "sch.party2": "The Grand Finale",
    "sch.party2Desc": "Let's dance until the end of the evening",
    "sch.party2Time": "6:00 PM - 7:30 PM",
  },
  ar: {
    "hero.weAreGettingMarried": "نتشرف بدعوتكم لزفافنا",
    "hero.inShaaAllah": "إن شاء الله",
    "hero.rsvp": "أكد حضورك",
    "overlay.tapToOpen": "اضغط للفتح",
    "lang.switchTo": "تغيير اللغة",
    "count.days": "أيام",
    "count.hours": "ساعات",
    "count.minutes": "دقائق",
    "count.seconds": "ثوانٍ",
    "count.title": "العد التنازلي",
    "count.subtitle": "إلى أجمل يوم في حياتنا",
    "day.title": "تفاصيل اليوم",
    "day.subtitle": "كل ما تحتاج إلى معرفته",
    "loc.title": "الموقع",
    "loc.maps": "افتح في الخرائط",
    "loc.calendar": "أضف إلى التقويم",
    "sch.title": "برنامج اليوم",
    "sch.subtitle": "ما أعددناه لكم",
    "dress.title": "قواعد اللباس",
    "dress.desc": "أفضل إطلالة لك، وأجمل حركاتك، وأفضل عذر للاحتفال.",
    "dress.palette": "ألوان حفل الزفاف",
    "acc.title": "الإقامة",
    "acc.subtitle": "أين تقيمون",
    "acc.optA": "الخيار أ",
    "acc.optB": "الخيار ب",
    "acc.locA": " بورت أندراتش · ساحلية بأجواء بحرية",
    "acc.locB": " داخل مايوركا · على بعد 10 دقائق من الحفل",
    "acc.aPre": "النوع: ",
    "acc.aBold": "شقق فندقية",
    "acc.aSuf": " (عادةً أوفر). تتوفر شقق لشخصين وأربعة أشخاص.",
    "acc.bPre": "أجمل و",
    "acc.bBold": "مع مسبح",
    "tr.title": "المواصلات",
    "tr.subtitle": "كيف تصلون",
    "tr.before": "سنوفر",
    "tr.bus": "حافلة ذهاب وإياب",
    "tr.after": "حتى لا تقلقوا بشأن المواصلات.",
    "gift.title": "الهدايا",
    "gift.subtitle": "هدية بكل محبة",
    "gift.desc": "حضوركم هو أعظم هدية لنا. ولمن يرغب في تقديم هدية، يمكنه ذلك بالطرق التالية:",
    "gift.envelope": "ظرف",
    "gift.preferred": "مفضّل",
    "gift.bank": "تحويل بنكي",
    "credit.madeBy": "صُنع بحب بواسطة",
    "rsvp.subtitle": "نأمل أن تكونوا معنا",
    "rsvp.attend": "هل ستحضر؟ *",
    "rsvp.yes": "نعم، سأحضر",
    "rsvp.no": "لا، لن أستطيع الحضور",
    "rsvp.name": "الاسم الكامل *",
    "names.and": "و",
    "rsvp.namePh": "اسمك",
    "rsvp.guests": "عدد الضيوف (بمن فيهم أنت)",
    "rsvp.message": "رسالة للعروسين (اختياري)",
    "rsvp.messagePh": "اكتب بضع كلمات...",
    "rsvp.send": "إرسال التأكيد",
    "rsvp.thanks": "شكرًا لكم! لقد استلمنا تأكيدكم.",
    "rsvp.sending": "جارٍ الإرسال...",
    "rsvp.error": "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
    "rsvp.written": "رسالة مكتوبة",
    "rsvp.drawn": "رسالة بخط اليد",
    "rsvp.undo": "تراجع",
    "rsvp.clear": "مسح",
    "rsvp.penColor": "لون القلم",
    "names.first": "محمد",
    "names.second": "شيرين",
    "hero.date": "الجمعة، ٨ يناير ٢٠٢٧",
    "hero.time": "٢:٣٠ م",
    "loc.hours": "الجمعة، يبدأ ٢:٠٠ م",
    "venue.name": "هيلتون كورنيش الإسكندرية",
    "venue.address": "٥٤٤ طريق الجيش، سيدي بشر، الإسكندرية",
    "venue.subtitle": "سيقام الاحتفال في",
    "venue.tapMap": "اضغط لفتح الخريطة",
    "dress.attire": "اللبس الرسمي: ملابس أنيقة",
    "footer.cantWait": "لا يمكننا الانتظار للاحتفال معكم",
    "note.title": "ملاحظة صغيرة",
    "note.baby": "«نتمنى لأطفالكم ليلة سعيدة»",
    "rsvp.intro": "لا شيء يسعدنا أكثر من الاحتفال بهذا اليوم محاطين بأحبائنا. يرجى إعلامنا إذا كنتم ستتمكنون من مشاركتنا الفرحة.",
    "rsvp.tapOpen": "اضغط للفتح",
    "rsvp.closeEnv": "إغلاق ظرف التأكيد",
    "rsvp.openEnv": "فتح ظرف التأكيد",
    "rsvp.yourName": "الاسم",
    "rsvp.fullNamePh": "اسمك الكامل",
    "rsvp.willAttend": "هل ستحضر؟",
    "rsvp.joyfully": "يسرني الحضور",
    "rsvp.regretfully": "أعتذر عن الحضور",
    "rsvp.plusOneQ": "هل سيرافقك ضيف إضافي؟",
    "rsvp.plusOneYes": "نعم، بكل سرور",
    "rsvp.plusOneNo": "بمفردي فقط",
    "rsvp.leaveMessage": "اترك رسالة للعروسين",
    "rsvp.couplePh": "اكتب بضع كلمات لمحمد وشيرين، أمنية أو ذكرى جميلة...",
    "rsvp.nameRequired": "يرجى كتابة اسمك.",
    "rsvp.sendBtn": "إرسال التأكيد",
    "rsvp.thankYouYes": "شكرًا لك،",
    "rsvp.thankYouNo": "شكرًا لإبلاغنا،",
    "rsvp.cantWait": "لا يمكننا الانتظار للاحتفال معكم.",
    "rsvp.missed": "سنفتقد وجودكم معنا.",
    "sch.katb": "كتب الكتاب",
    "sch.katbDesc": "عقد القران",
    "sch.katbTime": "٢:٠٠ م - ٣:٠٠ م",
    "sch.party1": "الحفلة",
    "sch.party1Desc": "موسيقى ورقص واحتفال",
    "sch.party1Time": "٣:٠٠ م - ٥:٠٠ م",
    "sch.buffet": "البوفيه",
    "sch.buffetDesc": "العشاء جاهز",
    "sch.buffetTime": "٥:٠٠ م - ٦:٠٠ م",
    "sch.party2": "الختام الكبير",
    "sch.party2Desc": "لنرقص حتى نهاية الحفل",
    "sch.party2Time": "٦:٠٠ م - ٧:٣٠ م",
  },
} as const;

export type TranslationKey = keyof (typeof translations)["en"];

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const readStoredLang = (): Lang => {
  try {
    return localStorage.getItem("lang") === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(readStoredLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem("lang", next);
    } catch {
      // ignore storage errors
    }
  };

  const t = (key: TranslationKey) => translations[lang][key];

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
};
