# Production Deployment Guide

This guide describes how to deploy the Groundwater Intelligence Platform to production using **MongoDB Atlas**, **Cloudinary**, **Render** (or Railway) for the Express API, and **Vercel** (or Netlify) for the React + Vite frontend.

---

## 1. Database Setup (MongoDB Atlas)
1. Create a free or dedicated cluster on MongoDB Atlas.
2. Create a database user with read/write permissions and copy the connection string (`MONGODB_URI`).
3. Configure IP network access (allow your backend host outbound IPs or `0.0.0.0/0` if using dynamic cloud hosting IPs).

## 2. Image Storage Setup (Cloudinary)
1. Create a Cloudinary account and locate:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
2. Set `CLOUDINARY_FOLDER=groundwater-platform`.

## 3. Deploy Backend API (Render / Railway)
A `render.yaml` blueprint is included at the repository root.
1. Connect your Git repository and select `backend` as the root directory.
2. Build Command: `npm install && npm run build`
3. Start Command: `npm run start`
4. Configure Environment Variables:
   - `NODE_ENV=production`
   - `PORT=5000`
   - `MONGODB_URI=<your-atlas-connection-string>`
   - `USE_IN_MEMORY_DB=false`
   - `JWT_SECRET=<random-64-character-secret>`
   - `JWT_EXPIRES_IN=1d`
   - `COOKIE_SECURE=true`
   - `FRONTEND_URL=https://your-frontend-domain.vercel.app`
   - `CLOUDINARY_CLOUD_NAME=<your-cloud-name>`
   - `CLOUDINARY_API_KEY=<your-api-key>`
   - `CLOUDINARY_API_SECRET=<your-api-secret>`
5. Once deployed, run the seed script once using your host shell (with `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` temporarily configured):
   ```bash
   npm run seed
   ```
   Remove `SEED_ADMIN_PASSWORD` after creating your initial administrator account, and sign in at `/admin/login` to configure Business Settings.

## 4. Deploy Frontend (Vercel / Netlify)
`frontend/vercel.json` is included to handle SPA client-side routing rewrites.
1. Import the repository into Vercel and set **Root Directory** to `frontend`.
2. Framework Preset: **Vite** (`npm run build`, output `dist`).
3. Configure Environment Variables:
   - `VITE_API_BASE_URL=https://your-backend-api.onrender.com/api`
   - `VITE_SITE_URL=https://your-frontend-domain.vercel.app`
4. Deploy and verify `https://your-frontend-domain.vercel.app/api` requests succeed with CORS configured.

## 5. Post-Deployment Verification Checklist
- Visit `/`, `/services`, `/technology`, `/projects`, `/how-it-works`, `/faq`, and `/contact`.
- Submit a test enquiry and verify it appears in `/admin/enquiries`.
- Sign in to `/admin/login`, update Business Settings with real business name, phone, WhatsApp, email, address, service areas, and Google Maps URL.
- Replace placeholder images with actual surveying equipment and fieldwork photographs via Gallery, Services, Equipment, and Projects managers.
