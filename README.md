# Sagor Chandra Roy: portfolio
Next.js, TypeScript and Supabase.

## Setup
1. Create a Supabase project and run `supabase.sql` in its SQL editor.
2. In Authentication, create your user, then turn off new sign-ups. Run:
   `insert into admins select id from auth.users where email='YOUR_LOGIN_EMAIL';`
3. In Storage, create a public bucket named `images`, then run:
   `create policy admin_upload on storage.objects for insert with check(bucket_id='images' and public.is_admin());`
4. Copy `.env.example` to `.env.local` and add the project URL and anon key.
5. Add `public/photo.jpg` and `public/cv.pdf`. Remove National ID, blood group, parents' names and references from the CV first.
6. `npm install && npm run dev`. The dashboard is at `/admin`.

## Deploy
Push to GitHub, import into Vercel and set the same two environment variables.
