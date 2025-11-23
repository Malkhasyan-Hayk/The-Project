"use client";

import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import resourcesToBackend from "i18next-resources-to-backend";
import { defaultNS } from "./settings";

export function initClientI18n(locale: string) {

    if (!i18next.isInitialized) {
        i18next
            .use(initReactI18next)
            .use(
                resourcesToBackend((lng: string, ns: string) =>
                    import(`../public/locales/${lng}/${ns}.json`)
                )
            )
            .init({
                lng: locale,
                fallbackLng: "en",
                defaultNS,
                interpolation: { escapeValue: false },
            });
    }

    return i18next;
}
