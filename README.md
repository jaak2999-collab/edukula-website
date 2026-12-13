# edukula website

Public website of JAADRUV TRISTONE LLP (product: edukula). Plain HTML, CSS and JavaScript, no build step.

- `index.html`, `styles.css`, `app.js`: the site. Company facts live in the `COMPANY` block at the top of `app.js`.
- `config.js`: database URL and publishable key for the contact form and school waitlist (Supabase table `enquiries`).
- `data/catalog.json`: the 2026-27 syllabus browser data.
- `schema.sql`: database table and access rules.
- `vercel.json`: hosting settings (clean URLs, security headers).

Deployed on Vercel; every push to `main` goes live.
