import {PAGES} from "@/config/pages.config";
import {verifySession} from "@/lib/services";
import {signOut} from "@/app/actions/auth";
import {initTranslations} from "@/i18n/server";
import {AvatarDropDown} from "@/components/ui-components/drop-downs/AvatarDropDown";

export default async function UserAvatar({locale}: { locale: "en" | "ru" }) {
    const {isAuth, email} = await verifySession()
    const {t} = await initTranslations(locale);

    return (
        <div>
            <AvatarDropDown
                isAuth={isAuth}
                email={email}
                href={PAGES.LOGIN(locale)}
                action={signOut}
                logoutLabel={t("navigation.logout")}
            />
        </div>
    )
}