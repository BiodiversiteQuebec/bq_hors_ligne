# bq_hors_ligne

Maintenance page for biodiversite-quebec.ca, served by GitHub Pages while the portal is offline.

- `index.html`: the page (FR/EN).
- `404.html`: a copy of `index.html`. GitHub Pages serves it for every other path (`/fr/atlas`, etc.), so every URL shows the maintenance page.
- `CNAME`: the custom domain.

Edit `index.html` and then copy it over `404.html`. Asset paths are absolute (`/assets/...`) so they work on deep paths.

## Cloudflare Worker (returns HTTP 503)

`src/worker.js` + `wrangler.toml` serve the same page with status **503** and a `Retry-After` header on every path, while `/assets/*` and `/favicon.ico` return 200. Use this instead of GitHub Pages when the domain's DNS is on Cloudflare.

- Test locally: `npx wrangler dev`, then open http://localhost:8787
- Deploy: `npx wrangler login` then `npx wrangler deploy`
- Change the retry hint: `RETRY_AFTER` in `wrangler.toml`
- Bring the portal back: delete the Worker's routes (or the Worker itself) in the Cloudflare dashboard. Traffic goes back to the DNS records' origin.
