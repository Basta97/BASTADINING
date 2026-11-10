-- Enable Write Access for Menu Items
-- Applied automatically by the Supabase CLI (`supabase db reset` / `supabase db push`).

-- Allow authenticated users to create new menu items
CREATE POLICY "Authenticated users can insert menu items"
ON public.menu_items FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

-- Allow authenticated users to update existing menu items
CREATE POLICY "Authenticated users can update menu items"
ON public.menu_items FOR UPDATE
USING (auth.role() = 'authenticated');

-- Allow authenticated users to delete menu items
CREATE POLICY "Authenticated users can delete menu items"
ON public.menu_items FOR DELETE
USING (auth.role() = 'authenticated');

-- Dashboard (staff) access: any signed-in user can read and manage reservations
-- and orders. Tighten this with a role/claims check before using real data.
CREATE POLICY "Authenticated users can view all reservations"
ON public.reservations FOR SELECT
USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update reservations"
ON public.reservations FOR UPDATE
USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can view all orders"
ON public.orders FOR SELECT
USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update orders"
ON public.orders FOR UPDATE
USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can view all order items"
ON public.order_items FOR SELECT
USING (auth.role() = 'authenticated');
