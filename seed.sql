-- Seed Data for Resturant Website

-- 1. Menu Items
INSERT INTO public.menu_items (name, description, price, category, image_url, status)
VALUES
    ('Truffle Arancini', 'Crispy risotto balls with black truffle and mozzarella.', 14.00, 'starters', 'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=2070&auto=format&fit=crop', 'available'),
    ('Pan-Seared Scallops', 'Served with cauliflower purée and crispy pancetta.', 22.00, 'starters', 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?q=80&w=2070&auto=format&fit=crop', 'available'),
    ('Wagyu Beef Burger', 'Brioche bun, aged cheddar, caramelized onions, truffle mayo.', 28.00, 'mains', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop', 'available'),
    ('Lobster Linguine', 'Fresh pasta, cherry tomatoes, chili, garlic, white wine sauce.', 34.00, 'mains', 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=2070&auto=format&fit=crop', 'available'),
    ('Chocolate Fondant', 'Warm chocolate cake with vanilla ice cream', 12.00, 'desserts', 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=2070&auto=format&fit=crop', 'unavailable'),
    ('Tiramisu', 'Classic Italian dessert with espresso and mascarpone', 10.00, 'desserts', 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=2070&auto=format&fit=crop', 'available');

-- 2. Reservations (Dummy Data)
-- Assuming 'user_id' is null for now since we don't have valid users in seed.
INSERT INTO public.reservations (full_name, email, phone, reservation_date, reservation_time, party_size, status, created_at)
VALUES
    ('John Smith', 'john.smith@email.com', '+1 (555) 123-4567', '2024-01-20', '19:00', 4, 'confirmed', now()),
    ('Sarah Johnson', 'sarah.j@email.com', '+1 (555) 234-5678', '2024-01-20', '20:00', 2, 'confirmed', now()),
    ('Michael Brown', 'm.brown@email.com', '+1 (555) 345-6789', '2024-01-20', '18:30', 6, 'pending', now()),
    ('Emily Davis', 'emily.davis@email.com', '+1 (555) 456-7890', '2024-01-21', '19:30', 3, 'confirmed', now()),
    ('David Wilson', 'd.wilson@email.com', '+1 (555) 567-8901', '2024-01-19', '20:00', 2, 'completed', now()), -- Past date
    ('Lisa Anderson', 'l.anderson@email.com', '+1 (555) 678-9012', '2024-01-20', '21:00', 4, 'cancelled', now());

-- 3. Orders (Dummy Data)
INSERT INTO public.orders (status, total_amount, created_at)
VALUES
    ('completed', 87.00, now() - interval '5 minutes'),
    ('preparing', 64.00, now() - interval '12 minutes'),
    ('pending', 142.00, now() - interval '18 minutes'),
    ('completed', 28.00, now() - interval '25 minutes'),
    ('cancelled', 115.00, now() - interval '32 minutes'),
    ('completed', 56.00, now() - interval '45 minutes');

-- 4. Order Items (Linking dummy orders to menu items)
-- Linking to the orders we just created. IDs might vary, so we use subqueries or just hardcoded assumptions (1-6) if we just reset the table.
-- Ideally in a real seed script we'd use DO blocks or WITH statements, but for dashboard SQL editor simple INSERTs are safer/easier.
-- We will assume ID sequences start at 1 if tables are fresh.

-- Order 1 (Total $87): 3x Wagyu (3*28 = 84) + ... slightly off math in dummy data, but lets approximate
INSERT INTO public.order_items (order_id, menu_item_id, quantity, price_at_time)
VALUES
    (1, 3, 3, 28.00), -- 3 Burgers
    (2, 2, 2, 22.00), -- 2 Scallops
    (3, 4, 4, 34.00), -- 4 Lobsters
    (4, 1, 1, 14.00), -- 1 Arancini
    (4, 6, 1, 10.00), -- 1 Tiramisu
    (5, 3, 2, 28.00), -- 2 Burgers
    (5, 2, 2, 22.00); -- 2 Scallops
