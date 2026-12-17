# Groundwater Intelligence & Underground Water Detection Platform

A full-stack, production-ready web platform for an Underground Water Detection, Groundwater Survey, and Borewell Point Selection business. Includes a customer-facing website (English + optional Telugu) built with **React.js + Vite + Tailwind CSS** and a secure role-based Admin Dashboard backed by **Node.js, Express.js, and MongoDB** (pure JavaScript ES Modules, no TypeScript).

---

## Key Features

### Customer-Facing Website
- **Home Page**: Asymmetric engineering hero, trust pillars, services overview, 4 surveying instruments preview (`ADMT AX500`, `PQWT S500`, `DDR1`, `Pool Finder Detector`), 4-step workflow, benefits, gallery preview, and booking CTAs.
- **About Us**: Mission, vision, surveying approach, instrumentation overview, and scientific integrity commitment.
- **Services & SEO Detail Pages (`/services/:slug`)**: Dedicated pages for all 6 survey services with overview, scope, audience, benefits, process steps, FAQs, and pre-filled enquiry booking.
- **Technology & Equipment (`/technology`, `/technology/:slug`)**: Equipment showcase with administrator-verified specifications (no fabricated depth or accuracy claims).
- **Projects & Gallery (`/projects`)**: Verified project cards, 7-category filterable gallery, lazy-loaded images, and keyboard-accessible lightbox.
- **How It Works (`/how-it-works`)**: 5-step customer journey timeline.
- **Dynamic FAQ (`/faq`)**: Accordion interface powered by MongoDB.
- **Contact & Enquiry System (`/contact`)**: Validated enquiry form saved to MongoDB, dynamic business contact details, optional Google Maps embed/link, and properly encoded WhatsApp links.
- **Bilingual Support**: English and Telugu switcher in the header.

### Secure Admin Dashboard (`/admin/login` & `/admin`)
- **Authentication & RBAC**: JWT authentication (HttpOnly cookie + Bearer header), `bcryptjs` password hashing, no public admin registration, role checks (`super_admin`, `admin`, `editor`).
- **Live Analytics Overview**: Real MongoDB aggregations for total/new/contacted/converted enquiries, status & land-type breakdowns, and content counts.
- **Enquiry Management**: Search, filter by status and date range, view details, update status (`New`, `Contacted`, `Follow-up`, `Converted`, `Closed`), save internal admin notes, trigger phone/WhatsApp actions, and delete enquiries.
- **Dynamic CMS**: Full CRUD + publish/unpublish + ordering for Services, Equipment (including dynamic specs rows), Gallery (multi-image upload + captions + categories), Projects (with verification gate before publishing), FAQs, and centralized Business Settings.
- **Image Storage**: Cloudinary integration (`CLOUDINARY_*` env vars) with safe local `/uploads` fallback when Cloudinary is unconfigured.

---

## Project Structure

```text
saman/
├── backend/
│   ├── src/
│   │   ├── config/         # Env, MongoDB, Cloudinary config
│   │   ├── controllers/    # REST route handlers
│   │   ├── middleware/     # Auth, RBAC, rate-limiting, validation, error handler
│   │   ├── models/         # Mongoose schemas (Admin, Service, Equipment, Gallery, Project, FAQ, Enquiry, BusinessSettings)
│   │   ├── routes/         # Express routers
│   │   ├── scripts/        # Idempotent database seed script
│   │   ├── services/       # Image upload/deletion service
│   │   ├── utils/          # Error classes, async wrapper, sanitization
│   │   ├── validators/     # Zod request schemas
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/placeholders/ # Clearly marked technical placeholder SVGs
│   ├── src/
│   │   ├── admin/          # Protected Admin Dashboard pages & upload field
│   │   ├── components/     # Navbar, Footer, EnquiryForm, SEO
│   │   ├── context/        # AuthContext, SettingsContext, LanguageContext
│   │   ├── layouts/        # PublicLayout
│   │   ├── pages/          # All 8 customer-facing pages + detail views
│   │   ├── services/       # API client & media URL helper
│   │   ├── types/          # Shared JSDoc / schema references
│   │   └── utils/          # Phone/WhatsApp link builders
│   ├── .env.example
│   ├── vercel.json
│   └── package.json
├── docker-compose.yml       # Local MongoDB 7 container
├── render.yaml              # Render deployment blueprint for backend
├── DEPLOYMENT.md            # Step-by-step production deployment guide
└── package.json             # npm workspaces root
```

---

## Local Setup & Development

### 1. Prerequisites
- Node.js `>= 20`
- MongoDB (local MongoDB, Docker via `docker-compose.yml`, or MongoDB Atlas URI)

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy the example environment files and fill in your values:
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```
- If you have Docker installed, start local MongoDB:
  ```bash
  docker compose up -d
  ```
- Or, for quick local evaluation without a MongoDB daemon, set `USE_IN_MEMORY_DB=true` in `backend/.env` (data resets on restart).

### 4. Seed Initial Data & Admin User
Set `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` in `backend/.env`, then run:
```bash
npm run seed
```

### 5. Run Development Servers
```bash
npm run dev
```
- Customer Website: `http://localhost:5173`
- Backend API: `http://localhost:5000`
- Admin Dashboard: `http://localhost:5173/admin/login`

---

## Testing & Verification
```bash
# Type-check both workspaces
npm run lint

# Run backend API/security tests + frontend component tests
npm test

# Production build
npm run build
```

---

## API Endpoints Overview
- `GET /api/health` — API health check
- `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me` — Admin authentication
- `GET /api/services`, `GET /api/services/:slug`, admin CRUD `/api/services/*`
- `GET /api/equipment`, `GET /api/equipment/:slug`, admin CRUD `/api/equipment/*`
- `GET /api/gallery`, admin CRUD `/api/gallery/*`
- `GET /api/projects`, `GET /api/projects/:slug`, admin CRUD `/api/projects/*`
- `GET /api/faqs`, admin CRUD `/api/faqs/*`
- `POST /api/enquiries` (public, rate-limited), admin `/api/enquiries/*`
- `GET /api/settings`, `PUT /api/settings` (admin)
- `GET /api/admin/dashboard` (admin aggregations)
- `POST /api/upload`, `POST /api/upload/multiple`, `DELETE /api/upload` (admin)
- `GET /sitemap.xml` — Dynamic XML sitemap
