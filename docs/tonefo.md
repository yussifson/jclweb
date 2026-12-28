# Local SQLite setup

For Supabase and the Vercel preview follow [the cloud guide](preview.md). The following instructions apply to local data only.

# Tonefo product publishing

## One-time setup by the site owner

Use Node 24 and run `npm ci` from the folder with package.json. The website and staff command must use the same server and data directory.

1. Set `TONEFO_DATA_DIR` in the server environment to an absolute path on a private, persistent disk. Local development defaults to `.tonefo` in the project. The staff command reads the shell environment directly, so export the same variable there.
2. Run `npm run staff -- add manager` in a private terminal. Save the printed key in a password manager. It is shown once. Use a distinct name and key for each person.
3. Run `npm run dev` locally, or use `npm run build` and `npm start` in production. Visit `/admin` and paste the key. Staff sessions last eight hours.
4. To revoke access and end all sessions for one person, run `npm run staff -- remove manager`. To replace a lost key, remove the old one and add the person again. All authorised staff have full product editing rights.

## Publish a product

1. Choose **Add product**. Enter the product name, brand and category. Use **Save draft** to keep unfinished entries private.
2. Add a description and at least one photo to publish. Use up to five JPG, WebP or PNG files, each below 8 MB and 30 megapixels, with a combined upload below 24 MB. Select **Use cover** to put a photo first.
3. Enter a price in Ghana cedis or leave it empty for **Ask for price**. Select the stock status. Enter model details in Specifications.
4. Choose **Preview product**, return to the editor, then **Publish**. Open **View store** to check the listing. Refresh any page already open to see changes.

**Duplicate** starts an independent copy. Check the model, photos, stock and price before saving it. **Unpublish** removes the listing from the shop and keeps a private draft. **Delete** permanently removes the listing. Photos shared with another listing are retained.

## Hosting and verification

Use a single writable Node host. SQLite stores staff key hashes, sessions, listings and compressed photos in catalogue.sqlite. Keep the directory outside the public web root and back it up with SQLite's online backup tools. Do not use ephemeral serverless storage or multiple independent replicas. For that environment, migrate to a shared database and object storage before launch.

Serve over HTTPS, preserve the public Host header and request Content-Length through the reverse proxy, allow up to 24 MB uploads, and bypass shared caching for /admin, /tonefo and /api/tonefo. Keep the runtime and framework on supported, patched releases before public deployment.

After building, run `node scripts/test-tonefo.mjs` with port 41879 free. The smoke test runs a temporary local server with a disposable database. It checks authentication, upload validation, draft privacy, publishing, concurrent edits, duplication, unpublishing, deletion and sign-out.

Customers send enquiries to the existing Tonefo WhatsApp number. The catalogue does not take payments or reserve stock. Project gallery updates still follow docs/gallery.md.
