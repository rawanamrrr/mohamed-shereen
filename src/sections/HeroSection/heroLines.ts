// The hero shows two texts one after the other: the families, then the couple. They share
// this layout, so "Families of" sits exactly where "The wedding of" appears next, and
// "Invite you to celebrate" where the date appears.
export const heroTextBox =
  "hero-text relative top-4 [@media(max-height:600px)]:-top-3 md:-top-4 items-center box-border caret-transparent flex flex-col min-h-[auto] min-w-[auto] outline-[3px] text-center z-10";

export const heroTopLine =
  "relative top-2 [@media(max-height:600px)]:top-6 md:-top-2 text-base font-bold box-border caret-transparent tracking-[1.2px] ltr:pl-[1.2px] md:ltr:pl-[17px] leading-5 min-h-[auto] min-w-[auto] outline-[3px] uppercase mb-4 md:text-lg md:tracking-[6.3px] md:leading-7";

const lowerLine =
  "text-base font-bold box-border caret-transparent tracking-[1.6px] ltr:pl-[1.6px] md:ltr:pl-[15px] leading-5 min-h-[auto] min-w-[auto] outline-[3px] uppercase md:text-lg md:tracking-[4.5px] md:leading-7";
export const heroDateLine = `${lowerLine} mt-5`;
export const heroSmallLine = `${lowerLine} mt-1.5`;

// Height of the couple's names (name, "&", name) between those lines.
export const heroNamesHeight = "h-[298px] md:h-[312px]";
