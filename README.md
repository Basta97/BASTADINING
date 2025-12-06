# BASTADINING

A modern, responsive restaurant website built with Next.js 16 and Tailwind CSS v4. This project features a sleek design with dark/light mode support, an interactive menu, shopping cart functionality, and a comprehensive admin dashboard.

![Project Banner](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop)

## Features

- **Modern & Responsive Design**: Built with a mobile-first approach using Tailwind CSS v4.
- **Theme Support**: Fully integrated Dark and Light modes with system preference detection and manual toggle.
- **Interactive Menu**: Browse dishes by category (Starters, Mains, Desserts, Drinks) with detailed descriptions and images.
- **Shopping Cart**: Add items to cart, view summary, and manage orders (Context API).
- **Reservation System**: User interface for booking tables.
- **Admin Dashboard**:
  - Analytics Overview
  - Order Management
  - Customer Management
  - Menu Item Management
  - Settings
- **Authentication**: Sign-in and Sign-up pages.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Theming**: [next-themes](https://github.com/pacocoursey/next-themes)
- **State Management**: React Context API (Cart)

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Basta97/BASTADINING.git
   cd resturant_xxx
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `/app`: App Router pages and layouts.
  - `/dashboard`: Admin dashboard routes.
  - `/api`: API routes (if applicable).
- `/components`: Reusable UI components (Navbar, Hero, Menu, Footer, etc.).
- `/context`: React Context providers (CartContext).
- `/lib`: Utility functions.
- `/public`: Static assets.

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## License

This project is licensed under the MIT License.
