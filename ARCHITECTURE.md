# Sevadha Website - Production Architecture

## Overview
A modern, responsive public-facing website with a complete admin dashboard/CMS for managing website content. The system follows a clean separation between the public website and the admin dashboard, communicating via a REST API.

## Technology Stack

### Frontend
- React 19 with TypeScript
- Vite 5 for build tooling and dev server
- Tailwind CSS 3 for styling
- React Router for client-side routing
- Lucide React for icons
- React Hook Form for form handling
- Zod for schema validation
- Axios for API communication
- dayjs for date formatting

### Backend
- Node.js with Express
- SQLite database with better-sqlite3
- JWT for authentication
- bcryptjs for password hashing
- Multer for file uploads
- mime-types for MIME type detection

## Directory Structure

sevadha-website/
+-- backend/                    # Node.js Express API
¦   +-- models/
¦   +-- routes/
¦   +-- middleware/
¦   +-- api/
¦   +-- database.sqlite
¦   +-- server.js
+-- src/                        # React frontend
¦   +-- components/
¦   ¦   +-- Dashboard/
¦   ¦   +-- Pages/
¦   ¦   +-- Sections/
¦   ¦   +-- Shared/
¦   ¦   +-- UI/
¦   +-- api/
¦   +-- context/
¦   +-- hooks/
¦   +-- layouts/
¦   +-- main.tsx
¦   +-- index.css
+-- public/                     # Static assets
+-- package.json
+-- vite.config.ts
+-- tailwind.config.ts
+-- tsconfig.json
+-- .env.example