import {NextRequest, NextResponse} from "next/server";
import {PAGES} from "@/config/pages.config";
import {getSession} from "@/lib/session";
import {i18nConfig} from "@/i18n/settings";


const protectedRoutes = ['/about']
const publicRoutes = ['/sign-in', '/']

export async function proxy(request: NextRequest) {
    const {pathname} = request.nextUrl;

    const url = request.nextUrl.clone();

    if (pathname === "/") {
        url.pathname = `/${i18nConfig.defaultLocale}`;
        return NextResponse.redirect(url);
    }

    const localeFromPath = i18nConfig.locales.find((lng) =>
        pathname.startsWith(`/${lng}`)
    );

    const acceptLang = request.headers.get("accept-language")?.split(",")[0];

    const locale: string =
        localeFromPath ||
        acceptLang ||
        i18nConfig.defaultLocale;

    let lang: "en" | "ru" = "en"

    if (locale === "en" || locale === "ru") {
        lang = locale;
    }

    const path = request.nextUrl.pathname
    const isProtectedRoute = protectedRoutes.includes(path.replace(`/${locale}`, ''))
    const isPublicRoute = publicRoutes.includes(path.replace(`/${locale}`, ''))

    const {email, password} = await getSession()

    if (isProtectedRoute && !(email && password)) {
        return NextResponse.redirect(new URL(PAGES.LOGIN(lang), request.nextUrl))
    }

    if (isPublicRoute && (email && password)) {
        return NextResponse.redirect(new URL(PAGES.HOME(lang), request.nextUrl))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ["/((?!_next|api|static|.*\\..*).*)"]
}