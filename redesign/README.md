# Sitapur ADDA Redesign

This branch is a safe workspace for the replacement site. The existing production site and API are not changed.

## Deployment plan
- Build the public site and admin interface.
- Use one Cloudflare Worker for both page routes and `/api/*` routes to avoid cross-worker CORS configuration.
- Use Cloudflare D1 for persistent news and e-paper records.
- Keep secrets out of source control.
- Test health, public news, admin login, create/edit/delete, and mobile layout before switching production traffic.

## Status
Scaffolding only. Not deployed and not production-ready yet.
