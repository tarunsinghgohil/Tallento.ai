# Tallento.ai Job Finder — Next.js + Tailwind

A clean, responsive UI implementation of the **Header** and **Hero Banner** as described in the spec. Built with **Next.js (Pages Router)** and **Tailwind CSS**, using modern, accessible React components.

## ✨ Features
- Responsive header with:
  - Brand (Tallento.ai) + tagline
  - Job Category, Find Jobs links with icons
  - Notifications bell with badge
  - Profile avatar
  - Gradient **+ Post a Job** CTA
  - Mobile hamburger menu
- Hero banner with:
  - Headline: **Find Your Dream Job Now**
  - Search bar with category dropdown, text input, and gradient button
  - Suggested tags
  - Features grid (3 cards with icons + copy)
  - Stats cards (Jobs Available, Companies Hiring, Candidates)
- Gradient borders, subtle glassmorphism, and dark theme

## 🧱 Tech
- Next.js **14** (Pages Router)
- React **18**
- Tailwind CSS **3**
- lucide-react for icons

## 🗂️ Project Structure
```
tallento-job-finder/
├─ components/
│  ├─ FeatureCard.jsx
│  ├─ Header.jsx
│  └─ StatCard.jsx
├─ pages/
│  ├─ _app.js
│  └─ index.js
├─ public/
│  └─ logo.svg
├─ styles/
│  └─ globals.css
├─ jsconfig.json
├─ next.config.js
├─ package.json
├─ postcss.config.js
└─ tailwind.config.js
```

## ▶️ Run Locally
> Requires **Node.js 18+** and **npm** or **pnpm**

```bash
# 1) Install deps
npm install

# 2) Start dev server
npm run dev

# 3) Open the app
# Visit http://localhost:3000
```

## 🚀 Deploy

### Vercel (Recommended)
1. Push this project to a **GitHub** repo.
2. Go to **vercel.com**, import the repo.
3. Framework preset: **Next.js**.
4. Root directory: the project root (this folder).
5. Build command: `next build` (auto)
6. Output directory: `.next` (auto)
7. Click **Deploy**.

### Netlify
1. Install Netlify Next.js plugin if prompted.
2. Build command: `next build`
3. Publish directory: `.next`
4. Use **Netlify Edge Functions**/adapter if asked (Netlify UI handles this for Next 13/14).

### Static Hosts (Not Recommended)
This app uses server-side Next.js features; prefer Vercel/Netlify for seamless DX.

## 🔧 Customization
- Update colors/gradients via `styles/globals.css` and Tailwind classes.
- Swap icons in components with any from `lucide-react`.
- Replace placeholder avatar with your own or a user system.
- Add routing or API routes as needed.

## ✅ Lint & Build
```bash
npm run lint
npm run build
npm start
```

## 📄 License
MIT — Do whatever, just keep the credits.

---

Built with ❤️ to match the provided UI brief.
