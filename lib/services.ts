import 'server-only'

import {cache} from "react";
import {getSession} from "@/lib/session";

export const verifySession = cache(async () => {
    const {email, password} = await getSession()

    return { isAuth: !!(email && password), email, password }
})

export const getResolvedParams = async (params: Promise<{ lng: "en" | "ru" }>) => {
    const resolvedParams = await params;
    return resolvedParams.lng;
}