'use client'

import AuthInput from "@/components/ui-components/inputs/AuthInput";
import {signIn} from "@/app/actions/auth";
import {useActionState} from "react";
import {useTranslation} from "react-i18next";
import {initClientI18n} from "@/i18n/client";

export default function SignInFormLayout({locale}: { locale:"en" | "ru" }) {
    const [state, action, pending] = useActionState(signIn, undefined)
    initClientI18n(locale)
    const {t} = useTranslation();

    return (
        <div className="w-full flex flex-col gap-2 lg:gap-10">
            <div className="w-full flex flex-col gap-2">
                <h1 className="text-neutral-800 text-left text-xl md:text-2xl lg:text-4xl uppercase tracking-wide font-bold">{t("signInPage.formHeader")}</h1>
                <p className="text-neutral-500 text-sm">{t("signInPage.formDescription")}</p>
                <span className="text-red-500 text-sm lg:text-lg tracking-wider my-4">{!!state?.message && t(`errorMessages.${state?.message}`)}</span>
            </div>
            <form action={action}>
                <div className="w-full flex flex-col gap-8 items-center">
                    <div className="w-full">
                        <AuthInput
                            required
                            id="email"
                            name="email"
                            label={t("labels.emailAddress")}
                            type="text"
                            placeholder="example@gmail.com"
                            error={state?.errors?.email?.map((error: string) => t(error))}
                        />
                    </div>
                    <div className="w-full">
                        <AuthInput
                            required
                            id="password"
                            name="password"
                            label={t("labels.password")}
                            type="password"
                            placeholder="* * * * * * * * *"
                            error={state?.errors?.password?.map((error: string) => t(error))}
                        />
                    </div>
                    <input type="hidden" name="locale" value={locale}/>
                    <div className="w-full">
                        <button
                            disabled={pending}
                            type="submit"
                            className="w-full bg-gray-800 text-white flex items-center justify-center p-4 rounded-md text-sm uppercase tracking-wider cursor-pointer hover:bg-gray-700 transition-colors duration-200"
                        >
                            {t("buttons.signIn")}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
