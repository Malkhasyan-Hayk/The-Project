export const defaultNS = "common";

export const languages = ["en", "ru"] as const;
export type Locale = (typeof languages)[number];

export const i18nConfig = {
    defaultLocale: "en",
    locales: languages,
    ns: ["common"],
} as const;
