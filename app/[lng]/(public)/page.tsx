import {Hero} from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import {getResolvedParams} from "@/lib/services";
import {initTranslations} from "@/i18n/server";

export default async function Home(props: {
    params: Promise<{ lng: "en" | "ru" }>;
}) {
    const {  params } = props;
    const locale: "en" | "ru" = await getResolvedParams(params);
    const { t } = await initTranslations(locale);

    return (
        <div className="w-full flex flex-col gap-12">
            <div className="py-8">
                <Hero title={t("home.heroTitle")} description={t("home.heroDescription")} buttonLabel={t("buttons.learnMore")}/>
            </div>
            <div className="py-8 bg-neutral-50">
                <Services  locale={locale}/>
            </div>
        </div>
    );
}
