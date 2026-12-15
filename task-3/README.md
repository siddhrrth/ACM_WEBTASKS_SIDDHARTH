# Student Resource Hub

A full-stack web application for students to share, discover, discuss, and manage academic resources (lecture notes, lab manuals, past papers, cheatsheets, and project guides).

## Architecture & Tech Stack

- **Database:** PostgreSQL (`users`, `resources`, `resource_comments` with primary keys, foreign keys, `ON DELETE CASCADE`, and indexes)
- **Backend:** Node.js + Express.js (`pg` parameterized SQL queries, JWT authentication, `bcryptjs` password hashing, `helmet`, `cors`)
- **Frontend:** React 19 + TypeScript + Vite (Fetch API client, responsive UI, modals, live search/filtering, loading/error states, toast notifications)

---

## Local Setup

### 1. Configure PostgreSQL
Create a PostgreSQL database (locally or on [Neon](https://neon.tech) / [Supabase](https://supabase.com)).

### 2. Backend (`server/`)
```bash
cd server
cp .env.example .env
# Edit .env with your DATABASE_URL and JWT_SECRET
npm install
npm run db:init   # Creates tables and inserts demo records
npm run dev       # Starts API on http://localhost:5000
```

Run backend tests:
```bash
npm test
```

### 3. Frontend (`client/`)
```bash
cd client
cp .env.example .env
# Ensure VITE_API_URL=http://localhost:5000/api
npm install
npm run dev       # Starts Vite on http://localhost:5173
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Health & PostgreSQL connectivity check |
| `POST` | `/api/auth/register` | Public | Register a new student account (`201`) |
| `POST` | `/api/auth/login` | Public | Authenticate & receive JWT (`200` / `401`) |
| `GET` | `/api/auth/me` | Bearer JWT | Get current authenticated user (`200` / `401`) |
| `GET` | `/api/resources` | Public | List/search/filter resources (`?q=&category=&semester=&sort=`) |
| `GET` | `/api/resources/:id` | Public | Get single resource with comments (`200` / `400` / `404`) |
| `POST` | `/api/resources` | Bearer JWT | Create a new resource (`201` / `400` / `401`) |
| `PUT` | `/api/resources/:id` | Owner/Admin | Update an existing resource (`200` / `400` / `401` / `403` / `404`) |
| `DELETE` | `/api/resources/:id` | Owner/Admin | Delete a resource (`200` / `400` / `401` / `403` / `404`) |
| `POST` | `/api/resources/:id/comments` | Bearer JWT | Add a comment to a resource (`201`) |
| `DELETE` | `/api/resources/:resourceId/comments/:commentId` | Owner/Admin | Delete a comment (`200`) |

---

## Cloud Deployment Guide

### 1. Database (Neon / Supabase / Render PostgreSQL)
1. Create a PostgreSQL instance and copy the connection string (`DATABASE_URL`).
2. Run `server/src/db/schema.sql` and `server/src/db/seed.sql` (or run `DATABASE_URL=... DATABASE_SSL=true npm run db:init` from `server/`).

### 2. Backend (Render or Railway)
- **Root Directory:** `server`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `DATABASE_URL`: your cloud PostgreSQL connection string
  - `DATABASE_SSL`: `true`
  - `JWT_SECRET`: a strong random string
  - `CLIENT_URL`: your deployed Vercel URL (e.g. `https://student-resource-hub.vercel.app`)

### 3. Frontend (Vercel)
- **Root Directory:** `client`
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variable:**
  - `VITE_API_URL`: `https://<your-render-backend>.onrender.com/api`
