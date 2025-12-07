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
- A Supabase project

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Basta97/BASTADINING.git
   cd resturant_xxx
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Database Setup:
   - Run the contents of `schema.sql` in your Supabase SQL Editor to create tables and RLS policies.
   - Run the contents of `seed.sql` to populate initial data.
   - Run `update_policies.sql` to enable admin write access.

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

- `/app`: App Router pages (public headers `/`, `/menu`, `/dashboard` protected routes).
- `/components`: Reusable UI components (Navbar, Hero, Menu, etc.).
- `/context`: Global state (MenuContext, CartContext).
- `/lib`: Supabase client/server utilities and types.
- `/public`: Static assets.

## License

This project is licensed under the MIT License.
