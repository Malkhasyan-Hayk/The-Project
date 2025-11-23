import {Hero} from "@/components/sections/Hero";
import {getResolvedParams} from "@/lib/services";
import {initTranslations} from "@/i18n/server";
import type {Metadata} from "next";
import Mission from "@/components/sections/Mission";
import Services from "@/components/sections/Services";
import Vision from "@/components/sections/Vision";

export const metadata: Metadata = {
    title: "About Us | The Project"
};

export default async function About(props: {
    params: Promise<{ lng: "en" | "ru" }>;
}) {
    const { params } = props;
    const locale = await getResolvedParams(params);
    const { t } = await initTranslations(locale);

    return (
        <div className="w-full flex flex-col gap-12">
            <div>
                <Hero title={t("aboutUs.heroTitle")} description={t("aboutUs.heroDescription")} buttonLabel={t("buttons.learnMore")}/>
            </div>
            <div>
                <Mission title={t("aboutUs.missionTitle")} description={t("aboutUs.missionDescription")}/>
            </div>
            <div>
                <Services locale={locale}/>
            </div>
            <div>
                <Vision title={t("aboutUs.visionTitle")} description={t("aboutUs.visionDescription")}/>
            </div>
        </div>
    );
}
