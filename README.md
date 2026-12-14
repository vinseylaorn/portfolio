# Orn Vinseyla portfolio

Run `npm ci` and `npm run dev`, then open `/portfolio/` on the local Next.js server. Run `npm run build` to export the home page and project case studies into `out/`. The GitHub Pages workflow publishes that directory.

Edit `src/data.ts` for contact details, skills, work history, workflow stages, and projects. The downloadable CV lives in `public/mycv.pdf`. The portrait and project screenshots are in `public/images/`.

The site follows the visitor’s system color preference and remembers a manual theme selection. Set `NEXT_PUBLIC_PROFILE_STATUS` at build time to display a confirmed availability status. `NEXT_PUBLIC_SITE_URL` overrides the GitHub Pages URL used for canonical links, sharing previews, robots, and the sitemap. An origin uses the configured portfolio path. A URL with a path uses that path.

The contact form validates the visitor’s details and opens an email draft in their email app. The visitor reviews and sends it there.
