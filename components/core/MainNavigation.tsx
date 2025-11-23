import {MENU} from "@/constants/menu.data";
import NavLink from "@/components/ui-components/linkes/NavLink";
import {initTranslations} from "@/i18n/server";

export default async function MainNavigation({ locale }: { locale: "en" | "ru" }) {
    const {t} = await initTranslations(locale);

    return (
        <ul className="flex flex-row gap-2 lg:gap-8 items-center justify-end text-sm font-semibold text-neutral-600">
            {MENU?.map(item => (
                <li key={item.id}>
                    <NavLink
                        href={item.href(locale)}
                        label={t("navigation." + item.name.toLowerCase())}
                    />
                </li>
            ))}
        </ul>
    )
}