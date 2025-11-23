'use server'

import {cookies} from 'next/headers'

export async function getSession() {
    const cookie = (await cookies()).get('session')?.value

    const splitData: string[] | undefined = cookie?.split(":")
    let email = undefined
    let password = undefined

    if (splitData && splitData?.length > 0) {
        email = splitData[0]
        password = splitData[1]
    }

    return {email, password}
}

export async function createSession(email: string, password: string) {
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    const session = `${email}:${password}`
    const cookieStore = await cookies()

    cookieStore.set('session', session, {
        httpOnly: true,
        secure: true,
        expires: expiresAt,
        sameSite: 'lax',
        path: '/',
    })
}

export async function deleteSession() {
    const cookieStore = await cookies()
    cookieStore.delete('session')
}

