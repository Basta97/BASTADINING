-- Enable Write Access for Menu Items
-- Run this in your Supabase SQL Editor to allow dashboard actions to work.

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
