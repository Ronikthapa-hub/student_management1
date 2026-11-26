# Student Management System (MERN)

Built in the same structure as your `Mernstack` project (ES modules, Express 5, Mongoose 9,
`schema / controller / routes / utils` folders, `{ success, message, result }` responses,
`PATCH` for update, React 19 + Vite + react-router-dom 7 + axios), with a dashboard
modelled on your screenshot.

```
Mern/
├── Backend/                      Express API  (port 8000)
│   ├── index.js
│   ├── .env                      your settings (already filled for local MongoDB)
│   └── src/
│       ├── connectToDb/connectToDb.js
│       ├── schema/               userSchema, studentSchema, lecturerSchema, model.js
│       ├── controller/           authController, studentController, lecturerController, dashboardController, crudHelper
│       ├── routes/               authRouter, studentRouter, lecturerRouter, dashboardRouter
│       ├── middleware/           isAuthenticated (JWT), errorHandler
│       └── utils/                sendMail.js, seed.js
└── frontend/                     React app (port 5173)
    └── src/
        ├── main.jsx  App.jsx  NavRoute.jsx  api.js  index.css
        ├── context/AuthContext.jsx
        └── component/            Login, Signup, ForgotPassword, ResetPassword, Dashboard, Layout,
                                  StudentForm (create + update), ReadStudents, ReadSpecificStudent,
                                  LecturerForm, ReadLecturers, ChangePassword …
```

## Features
- **Sign up / Log in / Log out**, JWT token, bcrypt-hashed passwords, protected pages and API routes
- **Forgot password** (emailed link, valid 15 min, one-time) and **Change password**
- **Students**: create, read all (search, filter by level / department / status, pagination), read one, update, delete
- **Lecturers**: create, read all (search, filters, pagination), update, delete
- **Dashboard**: students per level, total lecturers, registration chart by department, calendar, quick-access cards
- Everything entered in a form is saved to MongoDB and is shown in the lists and dashboard immediately

## Run it

You need Node 20+ and MongoDB (local, or a free MongoDB Atlas cluster).

**1. Backend**
```bash
cd Backend
npm install
# .env already exists. Edit MONGO_URI if you use Atlas (see .env.example)
npm run seed      # optional demo data: admin@example.com / admin123
npm start         # http://localhost:8000  (nodemon)
```

**2. Frontend** (new terminal)
```bash
cd frontend
npm install
npm run dev       # http://localhost:5173
```
Open http://localhost:5173 → **Create an account**, or log in with the seeded admin.

If the backend is not on port 8000, change `VITE_API_URL` in `frontend/.env`.

## API  (base `http://localhost:8000`)
Routes marked 🔒 need the header `Authorization: Bearer <token>`.

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/auth/signup` | `{ name, email, password }` → `{ token, user }` |
| POST | `/auth/login` | `{ email, password }` → `{ token, user }` |
| GET | `/auth/me` 🔒 | current user |
| PATCH | `/auth/change-password` 🔒 | `{ currentPassword, newPassword }` |
| POST | `/auth/forgot-password` | `{ email }` |
| POST | `/auth/reset-password/:token` | `{ password }` |
| POST / GET | `/student` 🔒 | create / read all (`?search=&level=&department=&status=&page=&limit=`) |
| GET / PATCH / DELETE | `/student/:id` 🔒 | read one / update / delete |
| POST / GET | `/lecturer` 🔒 | create / read all (`?search=&department=&status=&page=&limit=`) |
| GET / PATCH / DELETE | `/lecturer/:id` 🔒 | read one / update / delete |
| GET | `/dashboard/stats` 🔒 | level counts, department counts, totals |

## Forgot-password emails
Fill `SMTP_USER` and `SMTP_PASS` in `Backend/.env` (for Gmail use an **app password**).
If they are empty, the reset link is simply printed in the backend terminal, which is handy while developing.

## Security note about your original zip
`connectToDb.js` contained a real MongoDB Atlas username/password and `sendMail.js` a real Gmail app password.
They were **not** copied into this project (secrets now live in `.env`, which is git-ignored).
Because they were readable in the zip, please change that Atlas database password and revoke that Gmail app password.

## Ideas to extend
Photo uploads (multer), courses and results, role-based permissions, CSV export.
