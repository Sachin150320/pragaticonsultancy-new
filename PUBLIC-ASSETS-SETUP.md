# Public assets setup

The source/configuration archive intentionally excludes the large `public/` image directory so the code bundle remains practical to download.

Use the `public(1).zip` archive already uploaded in this conversation:
1. Extract `public(1).zip` into the `medical-education/` project root.
2. Confirm the resulting path is `medical-education/public/`.
3. Confirm `medical-education/public/images/paramedical-colleges/` and `medical-education/public/images/paramedical-logos/` exist.
4. The build script generates `public/college-search-index.json` during `npm run build`.

Do not extract the ZIP inside `app/`.
