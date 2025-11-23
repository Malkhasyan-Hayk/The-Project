import i18next from "i18next";
import resourcesToBackend from "i18next-resources-to-backend";
import { i18nConfig, Locale } from "./settings";

// This instance works ONLY on server
export async function initTranslations(
    locale: Locale,
    namespaces: string[] = [...i18nConfig.ns]
) {
    const i18nInstance = i18next.createInstance();

    await i18nInstance
        .use(
            resourcesToBackend((lng: string, ns: string) =>
                import(`../public/locales/${lng}/${ns}.json`)
            )
        )
        .init({
            lng: locale,
            fallbackLng: i18nConfig.defaultLocale,
            ns: namespaces,
            defaultNS: "common",
            interpolation: { escapeValue: false },
        });

    return {
        t: i18nInstance.t,
    };
}
