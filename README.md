# BASTADINING

A modern, responsive restaurant website built with Next.js 16, Tailwind CSS, and verified Supabase integration. This project features a high-end design with dark/light mode support, real-time data fetching, an interactive menu, and a secure admin dashboard.

![Project Banner](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop)

## Features

- **Modern & Responsive Design**: Built with a mobile-first approach using generic Tailwind CSS.
- **Theme Support**: Fully integrated Dark and Light modes with system preference detection.
- **Dynamic Content**:
  - **Menu**: Real-time fetching from Supabase database including categories (Starters, Mains, Desserts, Drinks).
  - **Reservations**: Dashboard view of table bookings.
  - **Orders**: Live tracking of order status and details.
- **Data Management**:
  - **Admin Dashboard**: Full CRUD capabilities for Menu Items.
  - **Optimistic UI**: Immediate feedback on actions with background synchronization.
- **Security**:
  - **Authentication**: Secure Sign-up and Sign-in flows using Supabase Auth.
  - **RLS Policies**: Row Level Security ensures only authenticated admins can modify data.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Database**: [Supabase](https://supabase.com/) (PostgreSQL)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State/Auth**: Supabase SSR Auth & React Context
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## Getting Started

### Prerequisites

- Node.js (v18+)
- Optional: a Supabase project (or the Supabase CLI + Docker for a local one)

### Installation

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/Basta97/BASTADINING.git
   cd BASTADINING
   npm install
   ```

2. Choose how to run it:

   **Option A: Demo mode (no Supabase, no credentials).** Just start the app:
   ```bash
   npm run dev
   ```
   When `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` are not set (or `NEXT_PUBLIC_DEMO_MODE=true`), the app runs against built-in demo data: 33 menu items with photos, 14 reservations and 16 orders (all fake names, emails and phones; see `lib/demo/seed-data.ts`). On `/auth`, sign in with **any email and a password of 6+ characters** to open the dashboard. Demo data lives in memory, so changes (adding or deleting menu items) reset on page reload.

   **Option B: Real Supabase.** Copy `.env.example` to `.env.local` and fill in your project's URL and anon key, then set up the database:
   - Local (Supabase CLI + Docker): `supabase start && supabase db reset` applies `supabase/migrations/*` and loads `supabase/seed.sql`.
   - Hosted project: run the migration files in `supabase/migrations/` (in order) and then `supabase/seed.sql` in the SQL editor.
   - Create a user (sign up on `/auth`) to access the dashboard. Any signed-in user can manage the dashboard, so tighten the policies in `supabase/migrations/20260101000100_dashboard_policies.sql` before real use.

3. Open [http://localhost:3000](http://localhost:3000).

## Project Structure

- `/app`: App Router pages (public headers `/`, `/menu`, `/dashboard` protected routes).
- `/components`: Reusable UI components (Navbar, Hero, Menu, etc.).
- `/context`: Global state (MenuContext, CartContext).
- `/lib`: Supabase client/server utilities and types; `lib/demo` holds the demo-mode data and client.
- `/supabase`: migrations, `seed.sql` and CLI config.
- `/public`: Static assets.

## License

This project is licensed under the MIT License.
