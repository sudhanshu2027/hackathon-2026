# Hackathon 2026 – Online System

Full-stack project:
- **Frontend:** React + Bootstrap (Vite)
- **Backend:** Next.js (API routes only) + MongoDB + JWT
- **Features:** Registration/Login, Team create/join, Round 1 Quiz (MCQs + scoring), Round 2 Code Submission, Admin (add questions, leaderboard)

## Quick Start

### 1) Backend
```bash
cd backend
cp .env.example .env            # edit values
npm install
npm run dev
```
Backend runs on **http://localhost:4000**.

### 2) Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on **http://localhost:5173**.

> Ensure MongoDB is running locally or provide a cloud URI.

## Admin
Set `ADMIN_SECRET` in `.env`. Admin endpoints require header:
```
x-admin-secret: <ADMIN_SECRET>
```

## API Overview
- `POST /api/auth/register` {name,email,password}
- `POST /api/auth/login` {email,password} -> {token}
- `POST /api/team/create` {teamName}  (auth)
- `POST /api/team/join` {teamCode}    (auth)
- `GET  /api/team/me`                 (auth)
- `GET  /api/quiz/getQuestions`       (auth)
- `POST /api/quiz/submit`             (auth) {answers:[{qid,choiceIndex}]}
- `POST /api/submissions/create`      (auth) {problemId,language,codeText,notes}
- `POST /api/admin/addQuestion`       (admin) {title,options:[...],answerIndex,marks=10}
- `GET  /api/admin/leaderboard`       (admin)
