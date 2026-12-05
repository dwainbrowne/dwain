# dwain.me

Build output for [dwain.me](https://dwain.me). **Do not edit here.**

The source is `apps/dwain-me` in the SnapSuite mono-repo. `bun run publish` there
builds the site and replaces this repo's contents. Cloudflare Pages project
`dwain` builds from `main` (output directory `public`).
Required Pages build command: `node scripts/check-youtube-referrers.mjs public`.
This rejects broken YouTube policies even when an older publisher replaces the site.

- `public/`: the static site
- `functions/api/contact.ts`: POST /api/contact, forwarded to the
  `dwain-me-contact` Worker over the `CONTACT_WORKER` service binding
- `functions/api/free-guide.ts`: POST /api/free-guide, the /free starter guide
  downloads; needs the `FREE_GUIDES` KV binding, answers 503 without it
