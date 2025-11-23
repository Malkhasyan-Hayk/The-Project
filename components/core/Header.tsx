import MainNavigation from "@/components/core/MainNavigation";
import UserAvatar from "@/components/badges/UserAvatar";
import LanguagesSwitcher from "@/components/ui-components/switchers/LanguagesSwitcher";

export default async function Header({ locale }: { locale: "en" | "ru" }) {

    return (
        <header className="bg-neutral-100 h-20 flex justify-between items-center px-2 md:px-8 sticky top-0 z-20">
            <div>
                <span className="hidden md:block text-neutral-800 text-left text-md lg:text-xl uppercase tracking-wide font-bold">The Project</span>
                <span className="block md:hidden text-neutral-800 text-left text-md lg:text-xl uppercase tracking-wide font-bold">T.P.</span>
            </div>
            <div className="flex gap-4 lg:gap-8 items-center justify-end">
                <div>
                    <MainNavigation locale={locale} />
                </div>
                <div>
                    <UserAvatar locale={locale}/>
                </div>
                <div>
                    <LanguagesSwitcher isActive={locale} />
                </div>
            </div>
        </header>
    )
}