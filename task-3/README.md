# Student Resource Hub

A full-stack web app built for students to share, search, and discuss academic resources like lecture notes, lab manuals, past papers, cheatsheets, and project guides.

## Live Links
- **Frontend (Vercel):** https://acm-webtasks-siddharth.vercel.app/
- **Backend API (Render):** https://student-resource-hub-api-4dsf.onrender.com/api/health
- **Demo Account:** `aarav@campus.edu` / `Student@123`

## How It's Built
- **Database (PostgreSQL on Neon):** Three normalized tables — `users`, `resources`, and `resource_comments` — connected with primary and foreign keys (`ON DELETE CASCADE`).
- **Backend (Node.js + Express):** REST API with parameterized SQL queries (`pg`), JWT authentication, `bcryptjs` password hashing, input validation, and proper HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `500`).
- **Frontend (React + TypeScript + Vite):** Responsive UI using `fetch` to talk to the Express API, with live search/filtering, create/edit/delete modals, comment threads, loading states, and toast notifications without page reloads.

## API Overview
- `POST /api/auth/register` & `POST /api/auth/login` — Create an account or sign in for a JWT
- `GET /api/resources` — List resources with optional `?q=`, `?category=`, `?semester=`, and `?sort=` filters
- `GET /api/resources/:id` — View a single resource along with its comments
- `POST /api/resources` — Publish a new resource (auth required)
- `PUT /api/resources/:id` — Edit a resource (owner or admin only)
- `DELETE /api/resources/:id` — Delete a resource (owner or admin only)
- `POST /api/resources/:id/comments` & `DELETE /api/resources/:resourceId/comments/:commentId` — Add or remove comments
