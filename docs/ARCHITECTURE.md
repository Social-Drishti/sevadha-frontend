# Sevadha Website - Production Architecture

## Overview

A production-ready CMS-driven website system consisting of a React public site, a Node/Express REST API, and a PHP CMS, all backed by a single SQLite database. The system follows a clean separation of concerns: the public website is CMS-driven, the admin dashboard operates as a thin session-based client for the API, and all data flows through the Node.js backend.

## Technology Stack

### Frontend (React Public Site)

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3 (compiled CMS assets; PostCSS for public site)
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Form Handling**: React Hook Form
- **Schema Validation**: Zod
- **HTTP Client**: Axios
- **Date Formatting**: dayjs
- **UI Library**: Custom components with SVG placeholders
- **API Communication**: All content fetched via `/api/v1` endpoints

### Backend (Node/Express REST API)

- **Runtime**: Node.js 18+ with Express
- **Database**: SQLite 3 via better-sqlite3
- **Authentication**: JWT (JSON Web Tokens) with `jti` revocation
- **Password Hashing**: bcryptjs
- **Middleware**: CORS, rate limiting, validation, error handling, multipart upload
- **File Uploads**: Multer + storage layer at `storage/uploads`
- **Environment**: dotenv-driven configuration

### PHP CMS (Admin Dashboard)

- **Runtime**: PHP 8.x
- **Session Management**: Native PHP sessions (`sevadha_cms`)
- **API Client**: Server-side cURL with JWT from session (never exposed to browser)
- **Styling**: Authored CSS (`assets/css/admin.css`) and JS (`assets/js/admin.js`)
- **HTTP Client**: cURL with JSON + multipart support, 401 handling, redirect on session expiry
- **CSRF Protection**: Token-based, form submissions
- **Assets**: Preconnected Google Fonts (Plus Jakarta Sans, Barlow Condensed, JetBrains Mono)

## Directory Structure

```
sevadha-website/
+-- frontend/                    # React public site (Vite + TypeScript + Tailwind)
|   +-- src/
|   |   +-- components/
|   |   |   +-- UI/               # Reusable UI components (Button, SmartImage, etc.)
|   |   |   +-- Layout/           # BrandLogo, Navbar, Footer, SiteLayout
|   |   |   +-- Sections/         # SectionRenderer + all section components
|   |   |   +-- Booking/          # BookingForm, BookingModal
|   |   |   +-- Pages/            # DynamicPage, NotFoundPage
|   |   +-- api/                  # client.ts (envelope unwrapping, asset URL resolution)
|   |   +-- context/              # SettingsContext, BookingContext
|   |   +-- hooks/                # usePage, useSeo
|   |   +-- data/                 # TypeScript contracts (types.ts)
|   |   +-- lib/                  # cn (className merging), format, bookingSchema
|   |   +-- main.tsx
|   |   +-- App.tsx
|   |   +-- index.html
|   +-- vite.config.ts
|   +-- package.json
|   +-- tsconfig.json
|   +-- .env.example
+-- backend/                     # Node.js Express REST API
|   +-- server.cjs               # Entry point (port 5000)
|   +-- app.cjs                  # App configuration with middleware
|   +-- routes/                  # API route handlers with auth/role guards
|   +-- services/                # Business logic (pages, sections, bookings, media, settings, stats, users, auth)
|   +-- models/                  # Data models (Page, Section, Booking, Media, User, Setting, ActivityLog)
|   +-- database/
|   |   +-- schema.sql            # Database constraints, enums, statuses, sources
|   |   +-- seed.cjs              # Canonical seed content and section data shapes
|   |   +-- sevadha.db            # SQLite database file
|   +-- .env.example
+-- cms/                         # PHP Admin Dashboard (thin API client)
|   +-- config.php               # Env loader, session setup, API constants
|   +-- api.php                  # Server-side JSON/multipart cURL client
|   +-- auth.php                 # Session auth guards (require_auth, require_admin)
|   +-- helpers.php              # Shared helpers (e, cms_url, asset_url, csrf, flash, status classes)
|   +-- bootstrap.php            # Bootstrap: config + helpers + api + auth inclusion
|   +-- partials/
|   |   +-- header.php           # Topbar + sidebar navigation + flash stack
|   |   +-- footer.php           # Toast layer + admin JS defer
|   +-- assets/
|   |   +-- css/
|   |   |   \-- admin.css        # Authored stylesheet (tokens, layout, components)
|   |   +-- js/
|   |   |   \-- admin.js         # Dependency-free vanilla JS (sidebar, confirms, flashes, json editors, media picker)
|   +-- .env                     # CMS-specific env (API_BASE_URL, CLIENT_URL, CMS_BASE_PATH)
|   +-- .env.example
|   +-- index.php               # Redirect: logged in → dashboard.php, otherwise → login.php
|   +-- login.php              # Credential form (POST /api/v1/auth/login)
|   +-- logout.php             # Sign-out (POST /api/v1/auth/logout)
|   +-- dashboard.php          # Overview stats, recent activity, quick actions
|   +-- pages.php              # Pages CRUD (create, edit, publish/unpublish, delete)
|   +-- page-edit.php          # Per-page editor (sections, templates, SEO)
|   +-- sections.php           # Sections CRUD (JSON editor, templates, reorder, status)
|   +-- section-edit.php       # Per-section editor (templates, data JSON, media refs)
|   +-- bookings.php           # Enquiry pipeline (filters: status, source, search)
|   +-- booking-view.php       # Single booking detail view
|   +-- media.php              # Media library (upload grid, delete, copy URL)
|   +-- users.php              # Users list (admin only: create, edit, delete)
|   +-- user-edit.php          # Per-user editor (name, email, role, password)
|   +-- settings.php           # Site settings (key-value editor, delete)
+-- storage/
|   +-- uploads/                 # Uploaded media files (served at /uploads/<filename>)
|   +-- logs/
|   +-- cache/
+-- docs/                        # Project documentation
|   +-- ARCHITECTURE.md
|   +-- README.md
+-- .env.example               # Root env template (PORT, NODE_ENV, JWT, BCRYPT, CLIENT_URL, CMS_URL, DB_PATH)
+-- package.json               # Root workspace (concurrently scripts for api/web/cms)
+-- .gitignore                # Ignores .env, storage/uploads, node_modules/dist, .next
```

## Data Flow

### Public Site

```
React (port 5173)
  → GET /api/v1/pages/:slug   (Node API, port 5000)
    → SQLite → JSON
      → React renders via SectionRenderer
```

### CMS Admin

```
Admin Browser (port 8000)
  → PHP CMS (port 8000, -t cms)
    → Server-side cURL to Node API (port 5000)
      → JWT from PHP session (never exposed to browser)
        → SQLite → JSON
          → PHP renders CMS screens
```

### CMS Data Persistence

- **Never** touches SQLite directly
- All data flows: Admin → PHP → cURL → Express → SQLite → JSON → response → PHP
- JWT stored server-side in PHP session only
- No second DB layer, no duplicated business logic

## API Specification

### Response Envelopes

- **Success**: `{ success: true, data, message?: string }`
- **Error**: `{ success: false, message, errors: [{ field, message }] }`

### Key Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/api/v1/health` | No | Health check |
| GET | `/api/v1/pages` | Optional | List pages with filters |
| GET | `/api/v1/pages/:slug` | Optional | Get page by slug (includes ordered sections) |
| GET | `/api/v1/pages/:id` | Yes | Get page by ID |
| POST | `/api/v1/pages` | Yes | Create page |
| PUT | `/api/v1/pages/:id` | Yes | Update page |
| PATCH | `/api/v1/pages/:id/status` | Yes | Toggle publish status |
| DELETE | `/api/v1/pages/:id` | Yes | Delete page |
| GET | `/api/v1/sections` | Optional | List sections with filters |
| GET | `/api/v1/sections/:id` | Yes | Get section by ID |
| POST | `/api/v1/sections` | Yes | Create section |
| PUT | `/api/v1/sections/:id` | Yes | Update section |
| POST | `/api/v1/sections/reorder` | Yes | Reorder sections on a page |
| PATCH | `/api/v1/sections/:id/status` | Yes | Toggle section status |
| DELETE | `/api/v1/sections/:id` | Yes | Delete section |
| GET | `/api/v1/bookings` | Optional | List bookings with filters |
| POST | `/api/v1/bookings` | No | Create booking (source: booking/callback/contact) |
| PATCH | `/api/v1/bookings/:id/status` | Yes | Update booking status |
| GET | `/api/v1/media` | Optional | List media with filters |
| POST | `/api/v1/media` (multipart) | No | Upload media file |
| DELETE | `/api/v1/media/:id` | Yes | Delete media |
| GET | `/api/v1/settings/public` | No | Public settings |
| GET | `/api/v1/settings` | Yes | All settings |
| PUT | `/api/v1/settings` | Yes | Update all settings |
| POST | `/api/v1/auth/login` | No | Login → `{ token, user }` |
| GET | `/api/v1/auth/me` | Yes | Current user |
| POST | `/api/v1/auth/logout` | Yes | Logout |

### Stats Overview

```json
{
  "pages": { "total": N, "published": N, "draft": N },
  "sections": { "total": N, "published": N, "draft": N },
  "bookings": { "total": N, "new": N, "contacted": N, "scheduled": N, "completed": N, "cancelled": N },
  "media": { "count": N },
  "users": { "total": N }
}
```

### Settings

- `GET /settings/public` – public (no auth)
- `GET /settings` – auth required
- `PUT /settings` – body `{ settings: { ... } }`, navigation/social/seo parsed from JSON

### Media

- Upload: `POST /media` multipart `file` + `title`, `alt_text`
- List: `GET /media` with `search`, `page`, `limit`
- Delete: `DELETE /media/:id`
- Served at: `/uploads/<filename>`
- URL format: `/uploads/your-image.jpg`

### Bookings

- Public: `POST /api/v1/bookings` → `{ reference_id: e.g. SHC-2026-B-xxxxx, ... }`
- Sources: `booking`, `callback`, `contact`
- List filters: `status`, `source`, `search`, `page`, `limit`
- Status update: `PATCH /bookings/:id/status`

## CMS Features

### Dashboard

- Overview stats (pages, sections, bookings, media, users)
- Recent activity timeline
- Quick actions (create page, manage sections, upload image, update settings)
- Publish status at a glance

### Pages CRUD

- Create/edit pages with title, slug, template, SEO meta
- Status: draft (hidden) / published (visible on public site)
- Each page has ordered published sections
- Delete removes page and all attached sections

### Sections CRUD

- 13 section types: `hero`, `page-header`, `care-programs`, `coverage-map`, `routine-schedule`, `faq`, `rich-text`, `stats`, `testimonials`, `cta`, `contact`, `booking-form`, `custom`
- Each type has a starter JSON template (defined in `helpers.php` `section_templates()`)
- JSON editor with validation, live template loading, media URL references
- Reorder via drag-and-drop style `POST /sections/reorder`
- Status: enabled (shown on page) / disabled (hidden)

### Bookings

- View all enquiries with filters (status, source, search)
- Status pipeline: `new → contacted → scheduled → completed → cancelled`
- Source: `booking` (home visit), `callback`, `contact` (contact enquiry)
- Update status per enquiry
- View single booking detail

### Media Library

- Upload images (JPG, PNG, WebP, max 5 MB)
- Grid view with preview, copy URL action
- Delete individual files
- URLs stored in section `data` JSON (e.g. `/uploads/image.jpg`)

### Users (Admin Only)

- List all CMS users
- Create new users (name, email, role: editor/admin, optional password)
- Edit existing users
- Delete users

### Site Settings

- Key-value editor for global settings
- Categories: `general`, `contact`, `seo`, `navigation`, `social`
- Navigation and social parsed as JSON objects/arrays
- SEO settings with structured fields
- Delete individual settings

## Development

### Ports

- **React**: `5173` (`npm --workspace frontend run dev`)
- **Node API**: `5000` (`npm --workspace backend run dev`)
- **PHP CMS**: `8000` (`php -S localhost:8000 -t cms`)

### Root Scripts (package.json)

```json
{
  "scripts": {
    "dev": "concurrently -n api,web -c blue,green \"npm run dev:backend\" \"npm run dev:frontend\"",
    "dev:frontend": "npm --workspace frontend run dev",
    "dev:backend": "npm --workspace backend run dev",
    "dev:cms": "php -S localhost:8000 -t cms",
    "build": "npm --workspace frontend run build",
    "lint": "npm --workspace frontend run lint",
    "seed": "npm --workspace backend run seed",
    "test": "npm --workspace backend test"
  }
}
```

### Running the Full Stack

```bash
npm run dev
# Starts: Node API (5000) + React (5173) + PHP CMS (8000)
```

### Seeding the Database

```bash
npm run seed
# Seeds: admin user (admin@sevadha.local / ChangeMe123!), pages, sections, settings
```

### API Smoke Tests

```bash
# Health
curl http://localhost:5000/api/v1/health

# Home page
curl http://localhost:5000/api/v1/pages/home

# Settings
curl http://localhost:5000/api/v1/settings/public

# Bookings list
curl "http://localhost:5000/api/v1/bookings?limit=10"
```