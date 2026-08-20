# ShopEase — E-Commerce SPA (React + Supabase)

A single-page e-commerce app with a persistent header/footer and three
button-navigated views: Home (product listing), User Portal (protected
sign up/login + add product), and Cart (quantities, total, place order).

## 1. Create the Supabase project

1. Go to https://supabase.com → New Project.
2. Once it's ready, open **SQL Editor** → New Query → paste the contents of
   `supabase/schema.sql` → Run. This creates the `products` and `orders`
   tables with RLS policies already applied.
3. Go to **Project Settings → API** and copy:
   - `Project URL`
   - `anon public` key

## 2. Configure the app

```bash
cp .env.example .env
```

Fill in `.env`:

```
VITE_SUPABASE_URL=https://xxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

`.env` is already in `.gitignore` — never commit it.

## 3. Run locally

```bash
npm install
npm run dev
```

Visit the printed localhost URL.

## 4. How it works

- **Home (`/`)** — fetches all rows from `products` (public read) and
  renders cards with "+ Add to Cart".
- **User Portal (`/portal`)** — shows a login/signup form via
  `supabase.auth.signInWithPassword` / `supabase.auth.signUp`. Once signed
  in, it swaps to an "Add Product" form that inserts into `products`
  (RLS only allows authenticated inserts, tagged with your `user_id`).
- **Cart (`/cart`)** — cart state lives in React Context and persists to
  `localStorage`. `+`/`-` change quantities, "Place Order" inserts a row
  into `orders` (items as JSON + total) and shows a success alert.

## 5. Deploy

### Vercel
1. Push this project to a GitHub repo.
2. Import the repo on https://vercel.com/new.
3. Framework preset: **Vite**.
4. Add the two env vars (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)
   under Project Settings → Environment Variables.
5. Deploy.

### Netlify
1. Push to GitHub, then "Add new site → Import an existing project".
2. Build command: `npm run build`, publish directory: `dist`.
3. Add the same two env vars under Site Settings → Environment Variables.
4. Deploy.

## 6. Submit

- GitHub repo link
- Live site link (Vercel/Netlify URL)
