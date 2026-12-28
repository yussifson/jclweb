# Updating the gallery

The gallery is published with the website. Edit `src/data/gallery.ts` and redeploy the site after each update.

## Add a photograph or design

1. Save an approved web-sized image under `public/images/projects/` with a unique filename.
2. Copy an entry in `galleryItems`. Give it a unique ID and a path starting with `/images/projects/`.
3. Write a short caption, one sentence about the work and alt text describing the view. Use a confirmed location only. Choose the appropriate category and keep renderings under `designs`.
4. Check the introduction in `galleryCategories` when the collection changes. The homepage selects three entries by ID in `src/app/page.tsx`. Keep those IDs or update the selection there.

## Add a walkthrough

Save a web-ready H.264 MP4 and a matching landscape JPG preview under `public/videos/`. Copy an entry in `galleryVideos` and update both paths, the title and the description. The current clips are silent 720p exports of slides 31 to 33 in JCL.pptx. For narrated videos, add captions and revise the silent-tour introduction in `src/app/projects/page.tsx`.

## Check before publishing

Run `npm run dev` and open `/projects` on mobile and desktop. Check the image crops, text and video controls. Verify the homepage selections and run `npm run build` before deploying. Confirm publishing rights for any new client material.
