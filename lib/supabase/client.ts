import { createBrowserClient } from '@supabase/ssr'
import { isDemoMode } from '@/lib/supabase/config'
import { createDemoBrowserClient } from '@/lib/demo/client'

export function createClient() {
    if (isDemoMode) return createDemoBrowserClient()

    return createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
}
