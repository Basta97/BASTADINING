-- BASTADINING demo seed data (fake names, emails and phones only).
-- Applied automatically by `supabase db reset` (see supabase/config.toml).

insert into public.menu_items (id, name, description, price, category, image_url, status) values
  (1, 'Antipasti Board', 'Cured meats, olives, marinated artichokes and warm focaccia.', 16.00, 'starters', 'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=1200&auto=format&fit=crop', 'available'),
  (2, 'Garlic Bread & Dips', 'Wood-fired garlic bread with aioli, tomato salsa and herb butter.', 9.00, 'starters', 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?q=80&w=1200&auto=format&fit=crop', 'available'),
  (3, 'Avocado & Poached Egg', 'Sourdough toast, smashed avocado, poached egg and chili flakes.', 12.50, 'starters', 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=1200&auto=format&fit=crop', 'available'),
  (4, 'Greek Salad', 'Tomato, cucumber, olives, red onion and feta with oregano dressing.', 11.00, 'starters', 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=1200&auto=format&fit=crop', 'available'),
  (5, 'Roasted Veggie Salad', 'Charred seasonal vegetables, rocket and lemon-tahini dressing.', 12.00, 'starters', 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1200&auto=format&fit=crop', 'available'),
  (6, 'Seared Beef Salad', 'Thin-sliced sirloin, crisp greens, chili and soy-lime dressing.', 15.50, 'starters', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop', 'available'),
  (7, 'Chicken Power Bowl', 'Grilled chicken, quinoa, red cabbage, egg and sesame dressing.', 13.50, 'starters', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop', 'available'),
  (8, 'Wagyu Beef Burger', 'Brioche bun, aged cheddar, caramelized onions and truffle mayo.', 28.00, 'mains', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop', 'available'),
  (9, 'Classic Cheeseburger & Fries', 'Double patty, pickles, house sauce and hand-cut fries.', 19.00, 'mains', 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?q=80&w=1200&auto=format&fit=crop', 'available'),
  (10, 'Seafood Linguine', 'Fresh pasta with prawns, cherry tomatoes, chili, garlic and white wine.', 32.00, 'mains', 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=1200&auto=format&fit=crop', 'available'),
  (11, 'Spaghetti Carbonara', 'Egg yolk, pecorino, crispy guanciale and black pepper.', 21.00, 'mains', 'https://images.unsplash.com/photo-1481931098730-318b6f776db0?q=80&w=1200&auto=format&fit=crop', 'available'),
  (12, 'Penne Arrabbiata', 'Penne in spicy tomato sauce with garlic and fresh basil.', 18.00, 'mains', 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=1200&auto=format&fit=crop', 'available'),
  (13, 'Farfalle Primavera', 'Bow-tie pasta, cherry tomatoes, rocket and parmesan shavings.', 19.50, 'mains', 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=1200&auto=format&fit=crop', 'available'),
  (14, 'Wood-Fired Margherita', 'San Marzano tomato, fior di latte, basil and olive oil.', 20.00, 'mains', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format&fit=crop', 'available'),
  (15, 'Pepperoni Pizza', 'Spicy pepperoni, mozzarella and roasted chili oil.', 22.00, 'mains', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop', 'available'),
  (16, 'Mixed Grill Platter', 'Chicken, lamb and beef skewers with grilled vegetables and dips.', 36.00, 'mains', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop', 'available'),
  (17, 'Pan-Roasted Salmon', 'Crisp-skin salmon, sauteed greens and lemon butter.', 29.00, 'mains', 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=1200&auto=format&fit=crop', 'available'),
  (18, 'Steak Frites', 'Grilled flat-iron steak, herb fries and peppercorn sauce.', 34.00, 'mains', 'https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=1200&auto=format&fit=crop', 'available'),
  (19, 'BBQ Pork Ribs', 'Slow-cooked ribs glazed in smoky barbecue sauce with slaw.', 31.00, 'mains', 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop', 'available'),
  (20, 'Herb Roasted Pork Chop', 'Bone-in chop, roasted potatoes and grain-mustard jus.', 27.00, 'mains', 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=1200&auto=format&fit=crop', 'unavailable'),
  (21, 'Seafood Paella', 'Saffron rice with prawns, mussels, squid and smoked paprika.', 33.00, 'mains', 'https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=1200&auto=format&fit=crop', 'available'),
  (22, 'Chocolate Fondant', 'Warm chocolate cake with vanilla ice cream.', 12.00, 'desserts', 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=1200&auto=format&fit=crop', 'unavailable'),
  (23, 'Tiramisu', 'Classic Italian dessert with espresso and mascarpone.', 10.00, 'desserts', 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=1200&auto=format&fit=crop', 'available'),
  (24, 'Raspberry Cream Cake', 'Vanilla sponge, raspberry compote and whipped cream.', 11.00, 'desserts', 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1200&auto=format&fit=crop', 'available'),
  (25, 'Honey Pancake Stack', 'Fluffy pancakes, whipped butter and wild honey.', 9.50, 'desserts', 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=1200&auto=format&fit=crop', 'available'),
  (26, 'Glazed Donut Trio', 'Three house donuts: chocolate, vanilla sprinkle and caramel.', 8.00, 'desserts', 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=1200&auto=format&fit=crop', 'available'),
  (27, 'Cappuccino', 'Double-shot espresso with silky steamed milk.', 4.50, 'drinks', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop', 'available'),
  (28, 'Espresso', 'Single-origin espresso, rich and balanced.', 3.50, 'drinks', 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?q=80&w=1200&auto=format&fit=crop', 'available'),
  (29, 'Fresh Lemonade', 'Squeezed lemons, cane sugar and a hint of mint.', 5.00, 'drinks', 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?q=80&w=1200&auto=format&fit=crop', 'available'),
  (30, 'Mint Mojito (Zero)', 'Alcohol-free mojito with lime, mint and soda.', 7.00, 'drinks', 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?q=80&w=1200&auto=format&fit=crop', 'available'),
  (31, 'Iced Tea with Lime', 'House-brewed black tea over ice with fresh lime.', 5.50, 'drinks', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=1200&auto=format&fit=crop', 'available'),
  (32, 'Citrus Cocktail Trio', 'A tasting flight of three signature citrus cocktails.', 14.00, 'drinks', 'https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=1200&auto=format&fit=crop', 'available'),
  (33, 'House Red Wine (Glass)', 'Medium-bodied red, ask your server for today''s pour.', 11.00, 'drinks', 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1200&auto=format&fit=crop', 'available');

insert into public.reservations (id, full_name, email, phone, reservation_date, reservation_time, party_size, status) values
  (1, 'Omar Haddad', 'omar.haddad@example.com', '+1 555 0101', current_date + 1, '19:00', 4, 'confirmed'),
  (2, 'Layla Mansour', 'layla.mansour@example.com', '+1 555 0102', current_date + 1, '20:00', 2, 'confirmed'),
  (3, 'Daniel Wright', 'daniel.wright@example.com', '+1 555 0103', current_date + 1, '18:30', 6, 'pending'),
  (4, 'Sofia Alvarez', 'sofia.alvarez@example.com', '+1 555 0104', current_date + 2, '19:30', 3, 'confirmed'),
  (5, 'Karim Nasser', 'karim.nasser@example.com', '+1 555 0105', current_date + 2, '21:00', 2, 'pending'),
  (6, 'Emma Clarke', 'emma.clarke@example.com', '+1 555 0106', current_date + 3, '20:00', 5, 'confirmed'),
  (7, 'Yusuf Demir', 'yusuf.demir@example.com', '+1 555 0107', current_date + 3, '18:00', 2, 'pending'),
  (8, 'Nora Bennett', 'nora.bennett@example.com', '+1 555 0108', current_date + 4, '19:00', 8, 'confirmed'),
  (9, 'Liam Foster', 'liam.foster@example.com', '+1 555 0109', current_date + 0, '21:00', 4, 'confirmed'),
  (10, 'Maya Singh', 'maya.singh@example.com', '+1 555 0110', current_date + -1, '20:00', 2, 'completed'),
  (11, 'Adam Reyes', 'adam.reyes@example.com', '+1 555 0111', current_date + -1, '19:30', 4, 'completed'),
  (12, 'Hana Kim', 'hana.kim@example.com', '+1 555 0112', current_date + -2, '18:30', 3, 'completed'),
  (13, 'Lucas Meyer', 'lucas.meyer@example.com', '+1 555 0113', current_date + -3, '20:30', 2, 'cancelled'),
  (14, 'Zainab Farouk', 'zainab.farouk@example.com', '+1 555 0114', current_date + -4, '19:00', 6, 'completed');

insert into public.orders (id, status, total_amount, created_at) values
  (1, 'pending', 0, now() - interval '6 minutes'),
  (2, 'preparing', 0, now() - interval '14 minutes'),
  (3, 'preparing', 0, now() - interval '23 minutes'),
  (4, 'ready', 0, now() - interval '35 minutes'),
  (5, 'pending', 0, now() - interval '52 minutes'),
  (6, 'completed', 0, now() - interval '75 minutes'),
  (7, 'completed', 0, now() - interval '130 minutes'),
  (8, 'completed', 0, now() - interval '190 minutes'),
  (9, 'completed', 0, now() - interval '320 minutes'),
  (10, 'cancelled', 0, now() - interval '480 minutes'),
  (11, 'completed', 0, now() - interval '1500 minutes'),
  (12, 'completed', 0, now() - interval '1700 minutes'),
  (13, 'completed', 0, now() - interval '2900 minutes'),
  (14, 'completed', 0, now() - interval '4400 minutes'),
  (15, 'completed', 0, now() - interval '5800 minutes'),
  (16, 'completed', 0, now() - interval '7300 minutes');

insert into public.order_items (order_id, menu_item_id, quantity, price_at_time)
select v.order_id, v.menu_item_id, v.quantity, m.price
from (values
  (1, 8, 2),
  (1, 27, 2),
  (2, 14, 1),
  (2, 11, 1),
  (2, 29, 2),
  (3, 10, 2),
  (3, 23, 1),
  (4, 9, 1),
  (4, 32, 1),
  (5, 16, 1),
  (5, 18, 1),
  (5, 4, 1),
  (6, 21, 2),
  (6, 33, 2),
  (6, 24, 1),
  (7, 19, 1),
  (7, 12, 1),
  (7, 30, 2),
  (8, 8, 1),
  (8, 5, 1),
  (8, 28, 2),
  (9, 15, 2),
  (9, 13, 1),
  (9, 31, 3),
  (10, 17, 1),
  (10, 1, 1),
  (11, 18, 2),
  (11, 33, 2),
  (11, 23, 2),
  (12, 14, 1),
  (12, 20, 1),
  (12, 29, 2),
  (12, 26, 1),
  (13, 10, 1),
  (13, 2, 1),
  (13, 25, 2),
  (14, 16, 2),
  (14, 7, 2),
  (14, 32, 2),
  (15, 11, 2),
  (15, 3, 2),
  (15, 27, 4),
  (16, 9, 2),
  (16, 22, 1),
  (16, 31, 2)
) as v(order_id, menu_item_id, quantity)
join public.menu_items m on m.id = v.menu_item_id;

update public.orders o set total_amount = coalesce((select sum(quantity * price_at_time) from public.order_items i where i.order_id = o.id), 0);

-- Identity columns were seeded with explicit ids, so move the sequences forward.
select setval(pg_get_serial_sequence('public.menu_items', 'id'), (select max(id) from public.menu_items));
select setval(pg_get_serial_sequence('public.reservations', 'id'), (select max(id) from public.reservations));
select setval(pg_get_serial_sequence('public.orders', 'id'), (select max(id) from public.orders));
select setval(pg_get_serial_sequence('public.order_items', 'id'), (select max(id) from public.order_items));
