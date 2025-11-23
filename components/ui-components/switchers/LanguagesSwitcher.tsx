"use client"

import {languages} from "@/i18n/settings";
import { usePathname, useRouter } from "next/navigation";
import {initClientI18n} from "@/i18n/client";

export default function LanguagesSwitcher({isActive}: {isActive: "en" | "ru"}) {
    const router = useRouter();
    const pathname = usePathname();

    const onChangeLanguage = (lng: "en" | "ru") => {
        const i18n = initClientI18n(lng)
        i18n.changeLanguage(lng)
        const newPath = pathname.replace(`/${isActive}`, `/${lng}`);
        router.push(newPath);
    }

    return (
        <div className="flex flex-col gap-2">
            {languages.map((language, index) => (
                <button
                    className={`cursor-pointer w-6 h-6 border capitalize rounded text-xs font-semibold text-neutral-800  ${isActive === language ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-neutral-600 hover:text-white hover:bg-neutral-800'} transition-colors duration-200`}
                    key={`language-${index}`}
                    onClick={() => onChangeLanguage(language)}
                >
                    {language}
                </button>
            ))}
        </div>
    )
}