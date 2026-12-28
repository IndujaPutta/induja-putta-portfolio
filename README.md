# Induja Putta — Portfolio

Single-page Data Analyst portfolio showcasing analytical skills, Power BI dashboards, data analytics projects, internship experience, and direct contact.

- **Live site:** https://induja-putta-portfolio.vercel.app/
- **GitHub repository:** https://github.com/IndujaPutta/induja-putta-portfolio

## Tech Stack

- **React 19**
- **Vite**
- **Tailwind CSS 4**
- **Framer Motion**
- **AOS** (Animate On Scroll)
- **EmailJS**
- **WebGL** (Fluid Splash Cursor)

## Run Locally

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Environment Variables

Create a `.env.local` file in the project root (git-ignored) and configure your EmailJS credentials:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

## Deploy & Update Steps (GitHub + Vercel)

This folder (`C:\Users\induj\OneDrive\Desktop\Portfolio_3`) is already connected to your public GitHub repository and your Vercel project (`induja-putta-portfolio`). Whenever you edit files (like `src/data/portfolioData.js` or `public/Induja_Putta_Resume.pdf`), follow these steps:

### 1. Test Locally
```bash
npm run lint
npm run build
```

### 2. Save & Push Updates to GitHub
```bash
git status
git add .
git commit -m "Describe your update"
git push
```
*(Note: `.env.local`, `.vercel`, and `node_modules` are ignored by `.gitignore` and will never be pushed to GitHub.)*

### 3. Deploy Updates to Vercel
```bash
vercel --prod
```
If you are setting up on a new computer:
1. Run `vercel login` and sign in in the browser.
2. Run `vercel link --project induja-putta-portfolio` to link the existing Vercel project.
3. Add the three `VITE_EMAILJS_*` variables in **Vercel Dashboard → Project Settings → Environment Variables** (or via `vercel env add <NAME> production`), then run `vercel --prod`.

---

Built during the placement training program at [TAP Academy](https://thetapacademy.com/) (full-stack development, AI and augmented reality training).
