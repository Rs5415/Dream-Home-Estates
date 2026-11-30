# Dream Home Estates

Official website for **Dream Home Estates** (`dreamhomesestates.in`), a real estate consultancy in Deoghar and Jasidih, Jharkhand.

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Vite 8
- **Backend (Optional Full-Stack Mode):** Express (`server.ts`) serving the production `dist/` bundle and persisting enquiries via `POST /api/enquiries`

## Local Development

```bash
npm install
npm run dev
```

The app runs on `http://localhost:3000`.

## Production Build & Verification

```bash
npm run lint
npm run build
```

All static assets—including the brand logo (`public/assets/`), favicons (`public/`), and property photographs (`dist/src/assets/images/`)—are bundled into `dist/` using deployment-safe relative paths (`base: './'`).

## Deployment Options

### Option 1: GitHub Pages (Static Hosting)

This repository includes `.github/workflows/deploy.yml` configured for GitHub Pages.

1. Initialize Git and push to the `main` branch on GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Dream Home Estates website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Wait for the **Deploy Dream Home Estates to GitHub Pages** workflow to finish under the **Actions** tab.

### Option 2: Full-Stack Node.js Hosting (Render, Railway, or VPS)

To run with the built-in `/api/enquiries` Express endpoint:

- **Build Command:** `npm ci && npm run build`
- **Start Command:** `npm start` (runs `NODE_ENV=production node server.ts` on `process.env.PORT` or `3000`)
- **Node Version:** Node.js `22.x`
