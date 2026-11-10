/**
 * Demo mode runs the whole app against in-memory demo data (lib/demo) instead of
 * a Supabase project. It is on when NEXT_PUBLIC_DEMO_MODE=true, or automatically
 * when the Supabase URL / anon key are not configured.
 */
export const isDemoMode =
    process.env.NEXT_PUBLIC_DEMO_MODE === 'true' ||
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const DEMO_COOKIE = 'bastadining_demo_user'
