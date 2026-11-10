import type { SupabaseClient } from '@supabase/supabase-js'
import { cookies } from 'next/headers'
import { DEMO_COOKIE } from '@/lib/supabase/config'

type Credentials = {
    email: string
    password: string
    options?: { data?: { full_name?: string } }
}

/**
 * Server-side stand-in for Supabase auth in demo mode.
 * Any well-formed email and a password of 6+ characters signs you in; the
 * "session" is just a cookie. Never use this outside local demos.
 */
export async function createDemoServerClient(): Promise<SupabaseClient> {
    const cookieStore = await cookies()

    const startSession = (email: string, fullName?: string) => {
        const user = {
            id: 'demo-user-' + Buffer.from(email).toString('hex').slice(0, 12),
            email,
            user_metadata: { full_name: fullName ?? email.split('@')[0] },
        }
        cookieStore.set(DEMO_COOKIE, encodeURIComponent(JSON.stringify(user)), {
            path: '/',
            sameSite: 'lax',
            maxAge: 60 * 60 * 8,
        })
    }

    const validate = ({ email, password }: Credentials) => {
        if (!email || !email.includes('@')) return { message: 'Please enter a valid email address' }
        if (!password || password.length < 6) return { message: 'Password must be at least 6 characters' }
        return null
    }

    const client = {
        auth: {
            signInWithPassword: async (c: Credentials) => {
                const error = validate(c)
                if (!error) startSession(c.email)
                return { data: {}, error }
            },
            signUp: async (c: Credentials) => {
                const error = validate(c)
                if (!error) startSession(c.email, c.options?.data?.full_name)
                return { data: {}, error }
            },
            signOut: async () => {
                cookieStore.delete(DEMO_COOKIE)
                return { error: null }
            },
        },
    }
    return client as unknown as SupabaseClient
}
