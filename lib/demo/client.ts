import type { SupabaseClient } from '@supabase/supabase-js'
import { DEMO_COOKIE } from '@/lib/supabase/config'
import { createDemoData } from './seed-data'

type Row = Record<string, unknown>
type Result = { data: unknown; error: { message: string } | null }

// One in-memory database per browser tab (resets on a full page reload).
let db: ReturnType<typeof createDemoData> | null = null
let nextId = 1000

function getDb() {
    if (!db) db = createDemoData()
    return db
}

export type DemoUser = {
    id: string
    email: string
    user_metadata: { full_name?: string }
}

export function readDemoUser(): DemoUser | null {
    if (typeof document === 'undefined') return null
    const match = document.cookie
        .split('; ')
        .find((c) => c.startsWith(`${DEMO_COOKIE}=`))
    if (!match) return null
    try {
        return JSON.parse(decodeURIComponent(match.slice(DEMO_COOKIE.length + 1)))
    } catch {
        return null
    }
}

/** Minimal query builder covering what the app uses: select/insert/update/delete + order/eq/single. */
class DemoQuery implements PromiseLike<Result> {
    private op: 'select' | 'insert' | 'update' | 'delete' = 'select'
    private columns = '*'
    private payload: Row[] = []
    private patch: Row = {}
    private filters: Array<[string, unknown]> = []
    private orderBy: { column: string; ascending: boolean } | null = null
    private wantSingle = false

    constructor(private table: keyof ReturnType<typeof createDemoData>) { }

    select(columns = '*') { this.columns = columns; return this }
    insert(rows: Row | Row[]) { this.op = 'insert'; this.payload = Array.isArray(rows) ? rows : [rows]; return this }
    update(values: Row) { this.op = 'update'; this.patch = values; return this }
    delete() { this.op = 'delete'; return this }
    eq(column: string, value: unknown) { this.filters.push([column, value]); return this }
    order(column: string, opts: { ascending?: boolean } = {}) {
        this.orderBy = { column, ascending: opts.ascending ?? true }
        return this
    }
    single() { this.wantSingle = true; return this }

    private matches(row: Row) {
        return this.filters.every(([c, v]) => row[c] === v)
    }

    private run(): Result {
        const rows = getDb()[this.table] as unknown as Row[]
        let out: Row[] = []
        if (this.op === 'insert') {
            const now = new Date().toISOString()
            out = this.payload.map((p) => ({ id: ++nextId, created_at: now, ...p }))
            rows.push(...out)
        } else if (this.op === 'update') {
            out = rows.filter((r) => this.matches(r))
            out.forEach((r) => Object.assign(r, this.patch))
        } else if (this.op === 'delete') {
            out = rows.filter((r) => this.matches(r))
            const keep = rows.filter((r) => !this.matches(r))
            rows.splice(0, rows.length, ...keep)
        } else {
            out = rows.filter((r) => this.matches(r))
        }

        if (this.orderBy) {
            const { column, ascending } = this.orderBy
            out = [...out].sort((a, b) => {
                const x = a[column] as string | number
                const y = b[column] as string | number
                return (x > y ? 1 : x < y ? -1 : 0) * (ascending ? 1 : -1)
            })
        }

        // Support the `order_items(count)` embed used by the orders dashboard.
        if (this.table === 'orders' && this.columns.includes('order_items(count)')) {
            out = out.map((o) => ({
                ...o,
                order_items: [{ count: getDb().order_items.filter((i) => i.order_id === o.id).length }],
            }))
        }

        if (this.wantSingle) {
            return out[0]
                ? { data: out[0], error: null }
                : { data: null, error: { message: 'No rows found' } }
        }
        return { data: out, error: null }
    }

    then<T1 = Result, T2 = never>(
        onfulfilled?: ((value: Result) => T1 | PromiseLike<T1>) | null,
        onrejected?: ((reason: unknown) => T2 | PromiseLike<T2>) | null,
    ): PromiseLike<T1 | T2> {
        return Promise.resolve().then(() => this.run()).then(onfulfilled, onrejected)
    }
}

/** Browser-side stand-in for the Supabase client when running in demo mode. */
export function createDemoBrowserClient(): SupabaseClient {
    const client = {
        from: (table: string) => new DemoQuery(table as keyof ReturnType<typeof createDemoData>),
        auth: {
            getUser: async () => ({ data: { user: readDemoUser() }, error: null }),
            onAuthStateChange: (cb: (event: string, session: { user: DemoUser } | null) => void) => {
                const user = readDemoUser()
                setTimeout(() => cb('INITIAL_SESSION', user ? { user } : null), 0)
                return { data: { subscription: { unsubscribe() { } } } }
            },
        },
    }
    return client as unknown as SupabaseClient
}
