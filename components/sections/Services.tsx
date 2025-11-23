import Service from "@/components/ui-components/texts/Service";
import {initTranslations} from "@/i18n/server";

export default async function Services({locale}: {locale: "en" | "ru"}) {
    const {t} = await initTranslations(locale);

    return (
        <div className="w-full px-8 py-8 flex flex-col justify-start lg:flex-row gap-24 lg:gap-12 lg:justify-evenly">
            <div className="flex items-center justify-center">
                <Service
                    title={t("services.serviceFirstTitle")}
                    description={t("services.serviceFirstDescription")}
                    buttonLabel={t("buttons.viewInService")}
                />
            </div>
            <div className="flex items-center justify-center">
                <Service
                    title={t("services.serviceSecondTitle")}
                    description={t("services.serviceSecondDescription")}
                    buttonLabel={t("buttons.viewInService")}
                />
            </div>
            <div className="flex items-center justify-center">
                <Service
                    title={t("services.serviceThirdTitle")}
                    description={t("services.serviceThirdDescription")}
                    buttonLabel={t("buttons.viewInService")}
                />
            </div>
        </div>
    )
}