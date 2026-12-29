# Millo (मिलो) — Restaurant Website

A responsive React + TypeScript + Tailwind CSS website built for **Millo (मिलो)**, a vegetarian restaurant at Ground Floor, Times Tower, Kamala Mills Compound, Lower Parel, Mumbai.

## Running Locally

With **Node.js / npm**:
```bash
npm install
npm run dev
```

With **Deno 2**:
```bash
deno install
deno run -A npm:vite
```

## Production Build

```bash
npm run build
```
or with Deno:
```bash
deno run -A npm:vite build
```

## Supabase Reservation Storage (Optional)

By default, the site runs in clearly labelled **Demo Mode**, storing pending reservation requests in the browser's `localStorage` so the workflow can be previewed immediately at `/reserve` and `/admin`.

To connect live Supabase storage:
1. Run [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL Editor.
2. Copy `.env.example` to `.env` and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Never expose a `service_role` key on the frontend.
3. Protect `/admin` with Supabase Auth so only authorised Millo staff can read or update guest reservations.

## Client Handoff Checklist (Before Launch)

1. **Official Menu Sheet (`src/data/menu.ts`)**: Add real categories, dish descriptions, ingredients, and INR prices. Set `restaurantInfo.menuPdfUrl` if a PDF menu should be downloadable.
2. **Dish Photography**: Replace the awaiting-upload placeholders for *Tempura Sushi*, *Broccoli Hummus Tartine*, *Spanakopita*, *Avocado Cream Cheese Sushi*, and *Chilaquiles Filo Cups*, and confirm the gallery photo pairings for *Mexican Tacodillas* and *Millo Pizza*.
3. **Standalone Logo (`src/data/restaurant.ts`)**: Set `logoImageSrc` once Millo provides a transparent SVG/PNG logo file.
4. **Instagram Link (`src/data/restaurant.ts`)**: Set `instagramUrl` to Millo's official profile URL.
5. **Reservation Preference**: Confirm whether Millo prefers WhatsApp/phone enquiries or the staff-managed Supabase reservation dashboard.
