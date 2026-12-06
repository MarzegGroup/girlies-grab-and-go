# Girlies Grab & Go — Next.js

Next.js App Router website built from the Girlies Grab & Go business plan.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
```

`next.config.mjs` uses `output: 'export'`, so the build also creates an `out` folder containing the static export.

## Before publishing

Open `components/EnquiryForm.js` and replace `your-email@example.com` with the business email address.

## GitHub

```bash
git init
git add .
git commit -m "Build Girlies Grab and Go Next.js website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Vercel

Import the GitHub repository into Vercel. Vercel detects the Next.js project and deploys it using the project configuration.
