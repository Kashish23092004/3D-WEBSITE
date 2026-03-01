# IELTS Prep Platform (React + Node.js + MongoDB)

This project is now structured as a full-stack app using your requested stack:

- **Frontend**: React (Vite)
- **Backend**: Node.js + Express
- **Database**: MongoDB (Mongoose)

## Project Structure

- `client/` → React UI (home page, preparation, practice, dashboard)
- `server/` → Express API + MongoDB models/routes/controllers

## Features Implemented (Foundation)

- Animated/modern IELTS home page with **Get Started** and clear flow.
- Preparation and Practice sections.
- Full mock and section mock listing.
- Backend API for attempts and dashboard summary.
- Attempt history with retry comparison fields (`previousBand`, `improvement`).
- Weak area summary and starter analytics from MongoDB data.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create backend env file:

```bash
cp server/.env.example server/.env
```

3. Ensure MongoDB is running and update `server/.env` if needed.

4. (Optional) Seed demo data:

```bash
npm run seed -w server
```

5. Run both frontend + backend:

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## API Endpoints

- `GET /api/health`
- `GET /api/tests/attempts`
- `POST /api/tests/attempts`
- `GET /api/dashboard/summary`

## Next Steps

- Add auth/user accounts.
- Add real question banks for 10+10+10+10 tests.
- Store syllabus checklists per user in DB.
- Add detailed graphs/charts and section trends.
- Build recommendation engine for resources/videos based on weak areas.
