# Bowl & Sip Co. — Full-Stack Next.js + MongoDB Web App

Fresh Salads, Juices & Shakes | Seed-Oil Free & Locally Sourced (India • Est. 2023)

## Features
- **Dynamic DB-Driven Menu & Pricing** (`/menu`): Build-Your-Own Salad Bowl (₹100 for 100 gm, ₹200 for 250 gm), Dairy & Hydration Bar, and Chiller Beverages loaded directly from MongoDB.
- **Admin Portal** (`/admin`): Manage Inventory stock, update Kitchen & Delivery order statuses, and restock items.
- **Coupons & Campaigns**: Validated coupon engine (e.g., `FRESH15` for 15% OFF orders ₹199+) and top campaign banner.
- **Brand Pages**:
  - `/about` — Editorial layout inspired by Ottolenghi
  - `/mission` — Impact-driven layout inspired by Sweetgreen
  - `/values` — Structured pillars inspired by Chipotle
  - Dark multi-column footer inspired by Chipotle

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.local.example` to `.env.local` and add your MongoDB connection string.
3. Place your exported PPT images and logo into `public/images/`:
   - `public/images/logo.png` (Bowl & Sip Co. logo)
   - `public/images/hero-spread.jpg` (Slide 1 "THIS LUNCH SPREAD>>>")
4. Run the dev server:
   ```bash
   npm run dev
   ```
5. Seed the database once by sending a `POST` request to `http://localhost:3000/api/seed`.
