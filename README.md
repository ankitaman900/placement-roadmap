# PlaceMent RoadMap

A premium full-stack placement preparation platform for college students covering DSA, DBMS, SQL, aptitude, mock interviews, coding practice, and resume building.

## Tech Stack

- Frontend: Next.js 14, React, Tailwind CSS, Framer Motion, next-themes
- Backend: Node.js, Express.js, MongoDB (Mongoose), JWT auth
- Security: Helmet, rate limiting, mongo sanitize, XSS clean, HPP
- Deploy: Vercel (frontend), Render/Railway (backend), MongoDB Atlas

## Monorepo Structure

```text
.
├── frontend/                 # Next.js app
│   ├── app/                  # App Router pages
│   ├── components/           # Reusable UI and sections
│   └── lib/                  # API + helpers
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── seed/
└── README.md
```

## Features Implemented

### Student Platform
- Premium landing page with animated hero, stats, features, FAQ, CTA
- Auth pages (login/signup structure)
- Student dashboard with progress/streak/leaderboard cards
- Courses module and category structure
- Coding practice module scaffold (LeetCode-style flow)
- Aptitude, interviews, resume, community pages scaffold
- Dark/light mode support

### Backend APIs
- Role-based auth (`student`, `admin`, `instructor`) with JWT
- Course APIs (list/create/enroll)
- Coding APIs (problems/create/submit/submissions)
- Interview APIs (book/list/update)
- Discussion APIs (list/create/reply)
- Notification APIs (list + admin announcements)
- Admin analytics API

### Database Models
- Users
- Courses (with lesson modules)
- CodingProblems
- Submissions
- Payments
- Interviews
- Certificates
- Notifications
- Discussions

## API Map

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/courses`
- `POST /api/courses`
- `POST /api/courses/:id/enroll`
- `GET /api/coding/problems`
- `POST /api/coding/problems`
- `POST /api/coding/submit`
- `GET /api/coding/submissions/me`
- `POST /api/interviews`
- `GET /api/interviews/me`
- `PATCH /api/interviews/:id`
- `GET /api/discussions`
- `POST /api/discussions`
- `POST /api/discussions/:id/replies`
- `GET /api/notifications/me`
- `POST /api/notifications/announcements`
- `GET /api/admin/analytics`

## Local Setup

### 1) Install dependencies

```bash
npm install
npm --prefix frontend install
npm --prefix backend install
```

### 2) Environment files

```bash
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
```

### 3) Run apps

Terminal 1:
```bash
npm run dev:backend
```

Terminal 2:
```bash
npm run dev:frontend
```

### 4) Seed dummy data

```bash
npm --prefix backend run seed
```

## Deployment

### Frontend on Vercel
- Root Directory: `frontend`
- Env: `NEXT_PUBLIC_API_URL=https://<your-backend>/api`

### Backend on Render/Railway
- Root Directory: `backend`
- Build: `npm install`
- Start: `npm start`
- Env:
  - `MONGO_URI`
  - `JWT_SECRET`
  - `JWT_EXPIRES=7d`
  - `FRONTEND_URL=https://<your-vercel-domain>`

### MongoDB Atlas
- Create cluster and user
- Add IP/network access
- Put Atlas connection string into `MONGO_URI`

## Security Checklist

- Password hashing with bcrypt
- JWT with expiry
- Rate limiting
- Input sanitation and XSS guards
- HTTP header hardening via Helmet

## Next Extensions You Can Add Fast

- Monaco editor live execution service with Docker sandbox
- Razorpay checkout + webhook verification
- Google OAuth and OTP email verification
- Real video interview integration (Agora/Zoom API)
- AI chatbot + AI coding hints + personalized roadmap engine
- Push notifications and certificate PDF rendering
