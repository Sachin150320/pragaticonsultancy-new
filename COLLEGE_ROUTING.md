# Centralized College Details (No Per-College Folders)

College details are stored centrally in `app/data/colleges/` and rendered by the four reusable renderer components in `app/components/colleges/`.

There are no `[slug]` route folders and no individual route folders/files for each college.

Each category uses one ordinary Next.js page:
- `/engineering-college-details?slug=<college-slug>`
- `/management-college-details?slug=<college-slug>`
- `/medical-college-details?slug=<college-slug>`
- `/nursing-college-details?slug=<college-slug>`

College listing cards and header search results link to these query-based routes. The route page reads `searchParams.slug`, finds the matching record in the relevant centralized data object, and renders the existing college-specific layout.

Run `npm install` and then `npm run build` to verify in your local environment.
