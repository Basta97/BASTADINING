export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            menu_items: {
                Row: {
                    id: number
                    name: string
                    description: string | null
                    price: number
                    category: string
                    image_url: string | null
                    status: 'available' | 'unavailable' | null
                    created_at: string
                }
                Insert: {
                    id?: number
                    name: string
                    description?: string | null
                    price: number
                    category: string
                    image_url?: string | null
                    status?: 'available' | 'unavailable' | null
                    created_at?: string
                }
                Update: {
                    id?: number
                    name?: string
                    description?: string | null
                    price?: number
                    category?: string
                    image_url?: string | null
                    status?: 'available' | 'unavailable' | null
                    created_at?: string
                }
            }
            reservations: {
                Row: {
                    id: number
                    user_id: string | null
                    full_name: string
                    email: string
                    phone: string | null
                    reservation_date: string
                    reservation_time: string
                    party_size: number
                    status: 'pending' | 'confirmed' | 'cancelled' | 'completed' | null
                    created_at: string
                }
                Insert: {
                    id?: number
                    user_id?: string | null
                    full_name: string
                    email: string
                    phone?: string | null
                    reservation_date: string
                    reservation_time: string
                    party_size: number
                    status?: 'pending' | 'confirmed' | 'cancelled' | 'completed' | null
                    created_at?: string
                }
                Update: {
                    id?: number
                    user_id?: string | null
                    full_name?: string
                    email?: string
                    phone?: string | null
                    reservation_date?: string
                    reservation_time?: string
                    party_size?: number
                    status?: 'pending' | 'confirmed' | 'cancelled' | 'completed' | null
                    created_at?: string
                }
            }
            orders: {
                Row: {
                    id: number
                    user_id: string | null
                    status: 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled' | null
                    total_amount: number
                    created_at: string
                }
                Insert: {
                    id?: number
                    user_id?: string | null
                    status?: 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled' | null
                    total_amount?: number
                    created_at?: string
                }
                Update: {
                    id?: number
                    user_id?: string | null
                    status?: 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled' | null
                    total_amount?: number
                    created_at?: string
                }
            }
            order_items: {
                Row: {
                    id: number
                    order_id: number
                    menu_item_id: number | null
                    quantity: number
                    price_at_time: number
                    created_at: string
                }
                Insert: {
                    id?: number
                    order_id: number
                    menu_item_id?: number | null
                    quantity: number
                    price_at_time: number
                    created_at?: string
                }
                Update: {
                    id?: number
                    order_id?: number
                    menu_item_id?: number | null
                    quantity?: number
                    price_at_time?: number
                    created_at?: string
                }
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            [_ in never]: never
        }
    }
}
