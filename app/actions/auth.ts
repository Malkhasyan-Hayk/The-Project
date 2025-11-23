'use server'

import {SignupFormSchema} from "@/lib/definitions";
import {FormState} from "@/lib/types";
import {createSession, deleteSession} from "@/lib/session";
import {redirect} from "next/navigation";
import {PAGES} from "@/config/pages.config";

export async function signIn(state: FormState, formData: FormData) {
    const locale: string | "ru" | "en" = formData.get('locale') as string
    const email: FormDataEntryValue | null = formData.get('email')
    const password: FormDataEntryValue | null = formData.get('password')

    const validatedFields = SignupFormSchema
        .safeParse({
        email,
        password,
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
        }
    }

    if (email !== "example@gmail.com" || password !== 'test-project-2025!') {
        return {
            message: 'invalidCredentials',
        }
    }

    await createSession(email, password)
    if (locale === "en" || locale === "ru") {
        redirect(PAGES.HOME(locale))
    }
    redirect(PAGES.HOME("en"))
}

export async function signOut() {
    await deleteSession()
    redirect(PAGES.LOGIN("en"))
}