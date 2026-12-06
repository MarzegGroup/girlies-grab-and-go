# Girlies Grab & Go website

A responsive static website prepared from the business plan. It uses plain HTML, CSS and JavaScript, so it can be previewed in a code canvas, uploaded directly to GitHub and deployed on Vercel without a build step.

## Preview locally

Open `index.html` in a browser. For the most reliable preview, run a simple local server from this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Before publishing

1. Open `script.js`.
2. Replace `your-email@example.com` with the business enquiry email.
3. Replace or add any final social links, policies and company details.
4. Review the wording and images before making the site public.

## Push to GitHub

```bash
git init
git add .
git commit -m "Launch Girlies Grab and Go website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Deploy to Vercel

### Dashboard

Import the GitHub repository into Vercel. No framework or build command is needed. The site entry point is `index.html`.

### Vercel Drop

You can also upload the project folder or ZIP through Vercel Drop.

### CLI

```bash
npm i -g vercel
vercel --prod
```

## Project structure

- `index.html` — page content and structure
- `styles.css` — responsive visual design
- `script.js` — mobile menu and enquiry form behaviour
- `assets/hero-vending.png` — website hero image
- `assets/machine-mockup.png` — machine mock-up from the plan
- `vercel.json` — clean static deployment configuration
