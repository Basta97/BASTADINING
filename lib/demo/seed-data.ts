// Demo data used when Supabase env vars are missing (see lib/supabase/config.ts).
// Mirrors supabase/seed.sql. Fake names, emails and phones only.

export type DemoMenuItem = { id: number; name: string; description: string; price: number; category: string; image_url: string; status: 'available' | 'unavailable'; created_at: string }
export type DemoReservation = { id: number; user_id: null; full_name: string; email: string; phone: string; reservation_date: string; reservation_time: string; party_size: number; status: 'pending' | 'confirmed' | 'cancelled' | 'completed'; created_at: string }
export type DemoOrder = { id: number; user_id: null; status: 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled'; total_amount: number; created_at: string }
export type DemoOrderItem = { id: number; order_id: number; menu_item_id: number; quantity: number; price_at_time: number; created_at: string }

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?q=80&w=1200&auto=format&fit=crop`

const daysFromNow = (d: number) => { const x = new Date(); x.setDate(x.getDate() + d); return x.toISOString().split('T')[0] }
const minutesAgo = (m: number) => new Date(Date.now() - m * 60000).toISOString()

export function createDemoData() {
  const now = new Date().toISOString()
  const menuItems: DemoMenuItem[] = [
    { id: 1, name: "Antipasti Board", description: "Cured meats, olives, marinated artichokes and warm focaccia.", price: 16.0, category: 'starters', image_url: unsplash('1541529086526-db283c563270'), status: 'available', created_at: now },
    { id: 2, name: "Garlic Bread & Dips", description: "Wood-fired garlic bread with aioli, tomato salsa and herb butter.", price: 9.0, category: 'starters', image_url: unsplash('1476224203421-9ac39bcb3327'), status: 'available', created_at: now },
    { id: 3, name: "Avocado & Poached Egg", description: "Sourdough toast, smashed avocado, poached egg and chili flakes.", price: 12.5, category: 'starters', image_url: unsplash('1482049016688-2d3e1b311543'), status: 'available', created_at: now },
    { id: 4, name: "Greek Salad", description: "Tomato, cucumber, olives, red onion and feta with oregano dressing.", price: 11.0, category: 'starters', image_url: unsplash('1505253716362-afaea1d3d1af'), status: 'available', created_at: now },
    { id: 5, name: "Roasted Veggie Salad", description: "Charred seasonal vegetables, rocket and lemon-tahini dressing.", price: 12.0, category: 'starters', image_url: unsplash('1540189549336-e6e99c3679fe'), status: 'available', created_at: now },
    { id: 6, name: "Seared Beef Salad", description: "Thin-sliced sirloin, crisp greens, chili and soy-lime dressing.", price: 15.5, category: 'starters', image_url: unsplash('1504674900247-0877df9cc836'), status: 'available', created_at: now },
    { id: 7, name: "Chicken Power Bowl", description: "Grilled chicken, quinoa, red cabbage, egg and sesame dressing.", price: 13.5, category: 'starters', image_url: unsplash('1546069901-ba9599a7e63c'), status: 'available', created_at: now },
    { id: 8, name: "Wagyu Beef Burger", description: "Brioche bun, aged cheddar, caramelized onions and truffle mayo.", price: 28.0, category: 'mains', image_url: unsplash('1568901346375-23c9450c58cd'), status: 'available', created_at: now },
    { id: 9, name: "Classic Cheeseburger & Fries", description: "Double patty, pickles, house sauce and hand-cut fries.", price: 19.0, category: 'mains', image_url: unsplash('1551782450-a2132b4ba21d'), status: 'available', created_at: now },
    { id: 10, name: "Seafood Linguine", description: "Fresh pasta with prawns, cherry tomatoes, chili, garlic and white wine.", price: 32.0, category: 'mains', image_url: unsplash('1563379926898-05f4575a45d8'), status: 'available', created_at: now },
    { id: 11, name: "Spaghetti Carbonara", description: "Egg yolk, pecorino, crispy guanciale and black pepper.", price: 21.0, category: 'mains', image_url: unsplash('1481931098730-318b6f776db0'), status: 'available', created_at: now },
    { id: 12, name: "Penne Arrabbiata", description: "Penne in spicy tomato sauce with garlic and fresh basil.", price: 18.0, category: 'mains', image_url: unsplash('1621996346565-e3dbc646d9a9'), status: 'available', created_at: now },
    { id: 13, name: "Farfalle Primavera", description: "Bow-tie pasta, cherry tomatoes, rocket and parmesan shavings.", price: 19.5, category: 'mains', image_url: unsplash('1473093295043-cdd812d0e601'), status: 'available', created_at: now },
    { id: 14, name: "Wood-Fired Margherita", description: "San Marzano tomato, fior di latte, basil and olive oil.", price: 20.0, category: 'mains', image_url: unsplash('1565299624946-b28f40a0ae38'), status: 'available', created_at: now },
    { id: 15, name: "Pepperoni Pizza", description: "Spicy pepperoni, mozzarella and roasted chili oil.", price: 22.0, category: 'mains', image_url: unsplash('1513104890138-7c749659a591'), status: 'available', created_at: now },
    { id: 16, name: "Mixed Grill Platter", description: "Chicken, lamb and beef skewers with grilled vegetables and dips.", price: 36.0, category: 'mains', image_url: unsplash('1555939594-58d7cb561ad1'), status: 'available', created_at: now },
    { id: 17, name: "Pan-Roasted Salmon", description: "Crisp-skin salmon, sauteed greens and lemon butter.", price: 29.0, category: 'mains', image_url: unsplash('1519708227418-c8fd9a32b7a2'), status: 'available', created_at: now },
    { id: 18, name: "Steak Frites", description: "Grilled flat-iron steak, herb fries and peppercorn sauce.", price: 34.0, category: 'mains', image_url: unsplash('1600891964092-4316c288032e'), status: 'available', created_at: now },
    { id: 19, name: "BBQ Pork Ribs", description: "Slow-cooked ribs glazed in smoky barbecue sauce with slaw.", price: 31.0, category: 'mains', image_url: unsplash('1544025162-d76694265947'), status: 'available', created_at: now },
    { id: 20, name: "Herb Roasted Pork Chop", description: "Bone-in chop, roasted potatoes and grain-mustard jus.", price: 27.0, category: 'mains', image_url: unsplash('1432139555190-58524dae6a55'), status: 'unavailable', created_at: now },
    { id: 21, name: "Seafood Paella", description: "Saffron rice with prawns, mussels, squid and smoked paprika.", price: 33.0, category: 'mains', image_url: unsplash('1559847844-5315695dadae'), status: 'available', created_at: now },
    { id: 22, name: "Chocolate Fondant", description: "Warm chocolate cake with vanilla ice cream.", price: 12.0, category: 'desserts', image_url: unsplash('1624353365286-3f8d62daad51'), status: 'unavailable', created_at: now },
    { id: 23, name: "Tiramisu", description: "Classic Italian dessert with espresso and mascarpone.", price: 10.0, category: 'desserts', image_url: unsplash('1571877227200-a0d98ea607e9'), status: 'available', created_at: now },
    { id: 24, name: "Raspberry Cream Cake", description: "Vanilla sponge, raspberry compote and whipped cream.", price: 11.0, category: 'desserts', image_url: unsplash('1565958011703-44f9829ba187'), status: 'available', created_at: now },
    { id: 25, name: "Honey Pancake Stack", description: "Fluffy pancakes, whipped butter and wild honey.", price: 9.5, category: 'desserts', image_url: unsplash('1567620905732-2d1ec7ab7445'), status: 'available', created_at: now },
    { id: 26, name: "Glazed Donut Trio", description: "Three house donuts: chocolate, vanilla sprinkle and caramel.", price: 8.0, category: 'desserts', image_url: unsplash('1551024601-bec78aea704b'), status: 'available', created_at: now },
    { id: 27, name: "Cappuccino", description: "Double-shot espresso with silky steamed milk.", price: 4.5, category: 'drinks', image_url: unsplash('1495474472287-4d71bcdd2085'), status: 'available', created_at: now },
    { id: 28, name: "Espresso", description: "Single-origin espresso, rich and balanced.", price: 3.5, category: 'drinks', image_url: unsplash('1510707577719-ae7c14805e3a'), status: 'available', created_at: now },
    { id: 29, name: "Fresh Lemonade", description: "Squeezed lemons, cane sugar and a hint of mint.", price: 5.0, category: 'drinks', image_url: unsplash('1523677011781-c91d1bbe2f9e'), status: 'available', created_at: now },
    { id: 30, name: "Mint Mojito (Zero)", description: "Alcohol-free mojito with lime, mint and soda.", price: 7.0, category: 'drinks', image_url: unsplash('1551538827-9c037cb4f32a'), status: 'available', created_at: now },
    { id: 31, name: "Iced Tea with Lime", description: "House-brewed black tea over ice with fresh lime.", price: 5.5, category: 'drinks', image_url: unsplash('1556679343-c7306c1976bc'), status: 'available', created_at: now },
    { id: 32, name: "Citrus Cocktail Trio", description: "A tasting flight of three signature citrus cocktails.", price: 14.0, category: 'drinks', image_url: unsplash('1544145945-f90425340c7e'), status: 'available', created_at: now },
    { id: 33, name: "House Red Wine (Glass)", description: "Medium-bodied red, ask your server for today's pour.", price: 11.0, category: 'drinks', image_url: unsplash('1510812431401-41d2bd2722f3'), status: 'available', created_at: now },
  ]
  const reservations: DemoReservation[] = [
    { id: 1, user_id: null, full_name: "Omar Haddad", email: 'omar.haddad@example.com', phone: '+1 555 0101', reservation_date: daysFromNow(1), reservation_time: '19:00:00', party_size: 4, status: 'confirmed', created_at: now },
    { id: 2, user_id: null, full_name: "Layla Mansour", email: 'layla.mansour@example.com', phone: '+1 555 0102', reservation_date: daysFromNow(1), reservation_time: '20:00:00', party_size: 2, status: 'confirmed', created_at: now },
    { id: 3, user_id: null, full_name: "Daniel Wright", email: 'daniel.wright@example.com', phone: '+1 555 0103', reservation_date: daysFromNow(1), reservation_time: '18:30:00', party_size: 6, status: 'pending', created_at: now },
    { id: 4, user_id: null, full_name: "Sofia Alvarez", email: 'sofia.alvarez@example.com', phone: '+1 555 0104', reservation_date: daysFromNow(2), reservation_time: '19:30:00', party_size: 3, status: 'confirmed', created_at: now },
    { id: 5, user_id: null, full_name: "Karim Nasser", email: 'karim.nasser@example.com', phone: '+1 555 0105', reservation_date: daysFromNow(2), reservation_time: '21:00:00', party_size: 2, status: 'pending', created_at: now },
    { id: 6, user_id: null, full_name: "Emma Clarke", email: 'emma.clarke@example.com', phone: '+1 555 0106', reservation_date: daysFromNow(3), reservation_time: '20:00:00', party_size: 5, status: 'confirmed', created_at: now },
    { id: 7, user_id: null, full_name: "Yusuf Demir", email: 'yusuf.demir@example.com', phone: '+1 555 0107', reservation_date: daysFromNow(3), reservation_time: '18:00:00', party_size: 2, status: 'pending', created_at: now },
    { id: 8, user_id: null, full_name: "Nora Bennett", email: 'nora.bennett@example.com', phone: '+1 555 0108', reservation_date: daysFromNow(4), reservation_time: '19:00:00', party_size: 8, status: 'confirmed', created_at: now },
    { id: 9, user_id: null, full_name: "Liam Foster", email: 'liam.foster@example.com', phone: '+1 555 0109', reservation_date: daysFromNow(0), reservation_time: '21:00:00', party_size: 4, status: 'confirmed', created_at: now },
    { id: 10, user_id: null, full_name: "Maya Singh", email: 'maya.singh@example.com', phone: '+1 555 0110', reservation_date: daysFromNow(-1), reservation_time: '20:00:00', party_size: 2, status: 'completed', created_at: now },
    { id: 11, user_id: null, full_name: "Adam Reyes", email: 'adam.reyes@example.com', phone: '+1 555 0111', reservation_date: daysFromNow(-1), reservation_time: '19:30:00', party_size: 4, status: 'completed', created_at: now },
    { id: 12, user_id: null, full_name: "Hana Kim", email: 'hana.kim@example.com', phone: '+1 555 0112', reservation_date: daysFromNow(-2), reservation_time: '18:30:00', party_size: 3, status: 'completed', created_at: now },
    { id: 13, user_id: null, full_name: "Lucas Meyer", email: 'lucas.meyer@example.com', phone: '+1 555 0113', reservation_date: daysFromNow(-3), reservation_time: '20:30:00', party_size: 2, status: 'cancelled', created_at: now },
    { id: 14, user_id: null, full_name: "Zainab Farouk", email: 'zainab.farouk@example.com', phone: '+1 555 0114', reservation_date: daysFromNow(-4), reservation_time: '19:00:00', party_size: 6, status: 'completed', created_at: now },
  ]
  const orderItems: DemoOrderItem[] = []
  const orders: DemoOrder[] = [
    { id: 1, user_id: null, status: 'pending', total_amount: 65.00, created_at: minutesAgo(6) },
    { id: 2, user_id: null, status: 'preparing', total_amount: 51.00, created_at: minutesAgo(14) },
    { id: 3, user_id: null, status: 'preparing', total_amount: 74.00, created_at: minutesAgo(23) },
    { id: 4, user_id: null, status: 'ready', total_amount: 33.00, created_at: minutesAgo(35) },
    { id: 5, user_id: null, status: 'pending', total_amount: 81.00, created_at: minutesAgo(52) },
    { id: 6, user_id: null, status: 'completed', total_amount: 99.00, created_at: minutesAgo(75) },
    { id: 7, user_id: null, status: 'completed', total_amount: 63.00, created_at: minutesAgo(130) },
    { id: 8, user_id: null, status: 'completed', total_amount: 47.00, created_at: minutesAgo(190) },
    { id: 9, user_id: null, status: 'completed', total_amount: 80.00, created_at: minutesAgo(320) },
    { id: 10, user_id: null, status: 'cancelled', total_amount: 45.00, created_at: minutesAgo(480) },
    { id: 11, user_id: null, status: 'completed', total_amount: 110.00, created_at: minutesAgo(1500) },
    { id: 12, user_id: null, status: 'completed', total_amount: 65.00, created_at: minutesAgo(1700) },
    { id: 13, user_id: null, status: 'completed', total_amount: 60.00, created_at: minutesAgo(2900) },
    { id: 14, user_id: null, status: 'completed', total_amount: 127.00, created_at: minutesAgo(4400) },
    { id: 15, user_id: null, status: 'completed', total_amount: 85.00, created_at: minutesAgo(5800) },
    { id: 16, user_id: null, status: 'completed', total_amount: 61.00, created_at: minutesAgo(7300) },
  ]
  const orderLines: Array<[number, number, number]> = [
    [1, 8, 2], [1, 27, 2], [2, 14, 1], [2, 11, 1], [2, 29, 2], [3, 10, 2], [3, 23, 1], [4, 9, 1], [4, 32, 1], [5, 16, 1], [5, 18, 1], [5, 4, 1], [6, 21, 2], [6, 33, 2], [6, 24, 1], [7, 19, 1], [7, 12, 1], [7, 30, 2], [8, 8, 1], [8, 5, 1], [8, 28, 2], [9, 15, 2], [9, 13, 1], [9, 31, 3], [10, 17, 1], [10, 1, 1], [11, 18, 2], [11, 33, 2], [11, 23, 2], [12, 14, 1], [12, 20, 1], [12, 29, 2], [12, 26, 1], [13, 10, 1], [13, 2, 1], [13, 25, 2], [14, 16, 2], [14, 7, 2], [14, 32, 2], [15, 11, 2], [15, 3, 2], [15, 27, 4], [16, 9, 2], [16, 22, 1], [16, 31, 2]
  ]
  orderLines.forEach(([orderId, menuItemId, quantity], idx) => {
    const item = menuItems.find((m) => m.id === menuItemId)!
    orderItems.push({ id: idx + 1, order_id: orderId, menu_item_id: menuItemId, quantity, price_at_time: item.price, created_at: now })
  })
  return { menu_items: menuItems, reservations, orders, order_items: orderItems }
}
