# 2019.ink development direction

- Preserve the pure black background, original animated Ghastly Panic logo, and minimal retro-digital aesthetic.
- Keep eight unlabeled merchandise images in four columns and two rows on desktop and mobile, with scroll space above and below. Preserve the artwork's proportions and transparency.
- Keep the Swedish manifesto at public/info.html, with its animation and noindex. Link to it from the invisible full-width area at the bottom of the storefront viewport. Render the storefront directly below the manifesto. Once the storefront reaches the top of the viewport, remove the manifesto and replace the history entry while preserving the storefront scroll position.

## Cloudflare Workers Static Assets

- The Worker is named 2019-2027. Its root configuration is wrangler.jsonc. The site uses only Static Assets and needs no build step or Worker script.
- Only public/ is served. Keep both HTML pages, fonts under public/fonts/, and any approved merchandise images or frontend assets there. Keep Git metadata, project instructions, Wrangler files, legacy GitHub Pages CNAME, local environment files, and credentials outside public/. Verify font redistribution rights before public deployment.
- From the repository root, run `npx wrangler dev --ip 127.0.0.1 --port 8765` and visit http://127.0.0.1:8765/. Verify the animated logo, fonts, four-column merchandise grid, separate manifesto and 404s for files outside public/. For a simple static preview, run `python -m http.server 8765 --bind 127.0.0.1 --directory public`.
- Run `npx wrangler deploy --dry-run` to check configuration and packaging without publishing.
- With explicit deployment approval, authenticate Wrangler to the intended Cloudflare account and run `npx wrangler deploy` from the repository root. Verify the Worker URL before attaching 2019.ink as a Workers Custom Domain and coordinating the DNS cutover from GitHub Pages. Keep the old site available until the cutover is approved. Do not commit credentials.
- If GitHub Pages still serves the live site from main and /(root), push the migration to a review branch and coordinate the merge with the cutover. The site entry point moves out of the repository root.
