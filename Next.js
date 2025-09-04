# Super Kebab – Ready-to-deploy Next.js website + Admin panel

## What you get
- Public menu page (`/`) reading live menu from Supabase
- Admin panel (`/admin`) to add/edit/delete menu items and upload images to Supabase Storage
- Secure server API (`/api/admin/menu`) that uses SUPABASE_SERVICE_ROLE_KEY (server-only)
- Example placeholder image

## Quick steps (short)
1. Sign up at Supabase and create a new project.
2. Run the SQL (see below) in Supabase SQL editor to create the `menu_items` table.
3. Create a public storage bucket named `menu-images`.
4. Copy your Supabase URL and keys.
5. Edit `.env.local` (create it from .env.example) with your Supabase keys and ADMIN_SECRET.
6. On your computer: `npm install` then `npm run dev`.
7. Visit `http://localhost:3000` and `http://localhost:3000/admin`.
8. Push to GitHub and deploy on Vercel. Add environment variables in Vercel dashboard identical to `.env.local`.
9. Connect your domain in Vercel and update DNS in your registrar (nazwa.pl).

## SQL to create the table (run in Supabase -> SQL editor)
```sql
create extension if not exists "pgcrypto";

create table public.menu_items (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text unique,
  category text,
  description text,
  price numeric(7,2) not null,
  meat_grams int default 0,
  image_url text,
  available boolean default true,
  created_at timestamptz default now()
);
```

## How admin works
- Admin page uploads images to `menu-images` public bucket and calls `/api/admin/menu` with header `x-admin-secret`.
- The API uses `SUPABASE_SERVICE_ROLE_KEY` to insert/update/delete rows.
- Keep `SUPABASE_SERVICE_ROLE_KEY` secret – only put it in Vercel environment variables, not in client code.

## Local development
1. Install Node.js (LTS), then:
   ```
   npm install
   npm run dev
   ```
2. Create `.env.local` using `.env.example`.

## Deployment (Vercel)
1. Push to GitHub.
2. On Vercel, Import Project -> connect your GitHub repo.
3. In Vercel Project settings add the environment variables:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY
   - ADMIN_SECRET
4. Deploy; then add your domain `superkebablebork.pl` and follow Vercel DNS instructions.

## Support
If you want I can:
- Prepare a CSV with your Glovo menu for bulk import.
- Help set env vars in Vercel or push the repo to your GitHub (if you give repo name).
