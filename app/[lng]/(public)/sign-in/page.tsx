import SignInFormLayout from "@/components/form-layouts/SignInFormLayout";
import {getResolvedParams} from "@/lib/services";
import {initTranslations} from "@/i18n/server";
import type {Metadata} from "next";

export const metadata: Metadata = {
    title: "Login | The Project"
};

export default async function SignInPage(props: {
    params: Promise<{ lng: "en" | "ru" }>;
}) {
    const { params } = props;

    const locale = await getResolvedParams(params);
    const { t } = await initTranslations(locale);

    return (
        <div className="flex flex-col-reverse lg:flex-row justify-between gap-8 lg:gap-4 pt-8 lg:pt-16 px-10 lg:px-20">
            <div className="flex-1">
                <h1 className="text-xl md:text-lg lg:text-xl mb-3 font-bold">{t("signInPage.title")}</h1>
                <p className="pr-0 lg:pr-20 text-sm lg:text-lg">{t("signInPage.description")} </p>
            </div>
            <div className="flex-1">
                <SignInFormLayout locale={locale}/>
            </div>
        </div>
    )
}