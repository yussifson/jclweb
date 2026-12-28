# JCL preview setup

Leave DNS, production environment variables and the live deployment unchanged. The local project folder contains package.json. Use Node 24 and run npm ci there.

## 1. Supabase

Open [Supabase](https://supabase.com/dashboard). Choose the JCL organization and create a dedicated free project for the preview. Store the database password in a password manager. The app does not use it.

1. Open SQL Editor, create a query, paste [the migration](../supabase/migrations/202612270001_tonefo.sql) and run it once. It creates new tables and access policies inside a transaction.
2. In Authentication → Users, add the owner as a confirmed user with an email and private password. Copy the user UUID. Disable public signups for this staff-only preview project.
3. Apply [the staff roles migration](../supabase/migrations/202612270003_staff_roles.sql) once. For a fresh project only, bootstrap the first super admin after verifying the owner's UUID and email. Use Staff Management for subsequent staff changes.

```sql
insert into public.tonefo_staff (user_id, role)
select id, 'super_admin' from auth.users
where id = 'REPLACE-WITH-OWNER-UUID'::uuid and email_confirmed_at is not null
and deleted_at is null
on conflict do nothing;
```

4. From Connect or Project Settings copy the Project URL and publishable key into the local .env.local file as SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY. Use the HTTPS project URL, not the dashboard URL. No service-role key is required.

## 2. Product photos

For a Supabase-only preview, run [the storage migration](../supabase/migrations/202612270002_storage.sql) after the catalogue migration. Leave all four R2 variables empty. Only the Supabase URL and publishable key are needed. No payment or Cloudflare account is needed for this route.

### Optional Cloudflare R2

Choose R2 only if you want to activate its subscription. Copy existing objects to the new provider under the matching keys before switching providers.

In [Cloudflare](https://dash.cloudflare.com/) open R2 Object Storage and create a private Standard bucket named jcl-tonefo-preview with automatic location. Leave public access and custom domains disabled. Check any billing terms before enabling R2.

Under Manage API Tokens create a bucket-scoped Object Read & Write token for that bucket alone. Put the account ID, bucket name, access key ID and secret access key into R2_ACCOUNT_ID, R2_BUCKET, R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY in .env.local. Use the S3 credentials, not the Cloudflare API token value. See [R2 authentication](https://developers.cloudflare.com/r2/api/tokens/).

Only Tonefo product photos are stored in this bucket. The existing construction gallery and videos remain bundled with the website. R2 photos are served through the app after Supabase checks the listing's visibility.

## 3. Local check and Vercel preview

Run `node --env-file=.env.local scripts/check-cloud.mjs` to check the Supabase table and, in R2 mode, write, read and remove a unique temporary object. Restart npm run dev. Sign in at /admin with the authorized Supabase user. Publish one approved product, check it in a private window, then unpublish and verify its photo is private.

Use a Vercel account with access to the existing JCL project. In Project Settings → Environment Variables set the same two Supabase values (plus the four R2 values only if using R2) for **Preview only** on a trusted branch. Do not give untrusted preview code access to secrets. Keep the database and bucket separate from production. No NEXT_PUBLIC_ prefix. Keep .tonefo and .env.local out of deployments.

Link the existing JCL project with `npx vercel link` and confirm the team and project before deploying. Use `npx vercel deploy --target preview`. Do not promote, alias, change DNS or deploy with --prod. Check /, /projects, /tonefo and /admin on the generated preview URL. Verify the preferred domain before any later launch. The source currently uses jclroyalgh.com as its canonical URL.
