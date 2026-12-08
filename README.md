# Hammad Asghar — Portfolio (Next.js)

A very basic one-page portfolio for Hammad Asghar: full-stack web developer
(React & Next.js websites, Flutter mobile apps), based in Pakistan.

Built with Next.js App Router, TypeScript, and plain CSS. No Tailwind, no
database, no environment variables, no invented projects, employers,
degrees, clients, or results.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the defaults (Framework: Next.js, Build Command: `npm run build`,
   Output: default). No environment variables are needed.
4. Click **Deploy**.

## Domain — do not move it yet

The domain **hammadasghar.is-a.dev** currently points to GitHub Pages
(`chsab178.github.io`, the static portfolio site), via
[is-a-dev/register PR #64746](https://github.com/is-a-dev/register/pull/64746).

Do **NOT** move that domain to Vercel until Hammad says so. Moving it
requires a new PR to `is-a-dev/register` changing the CNAME to
`cname.vercel-dns.com` (plus Vercel's TXT verification record), waiting for
that PR to merge, and then adding the domain in the Vercel project settings.
