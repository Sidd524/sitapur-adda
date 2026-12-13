# सीतापुर ADDA

Tagline: खबर से आगे खबरदार

## API Worker setup
1. Keep this API project separate from the static website Worker.
2. In Cloudflare > Workers > sitapur-adda-api, connect this repository with root directory `/` only if you configure the API worker's entry point as `worker.js`; otherwise deploy `worker.js` manually as the Worker script.
3. Keep D1 binding name exactly `DB` and select existing database `sitapur-adda-db`.
4. In D1 Console, run all SQL in `schema.sql`.
5. Set the existing Worker Secret `ADMIN_PASSWORD` (your private 8-character password). Do not add it to GitHub.
6. Deploy the API Worker. Test `/api/health` and then the website.

## Website deployment
The static site is `index.html`, `admin.html`, and `news.pdf`. Connect the existing site Worker to GitHub under Workers & Pages > site Worker > Settings > Builds. Set production branch `main`, root directory `/`, and deploy the static assets. Confirm the Worker name and build configuration before saving.

## Features and limits
- Public news feed and search/category filters.
- Admin publish and delete using HTTPS and the ADMIN_PASSWORD secret.
- Demo e-paper PDF only. The PDF upload picker is local preview only; permanent PDF/image upload needs object storage (not included).
- No user accounts, comments, analytics, push alerts, or automatic fact-checking.
