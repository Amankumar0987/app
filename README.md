# 🧠 Online Quiz System (Full Stack MERN)

A full-stack Online Quiz Application built using React, Node.js, Express, and MongoDB.

This project supports:

- User Registration & Login (JWT Authentication)
- Admin Role Access
- Create Quiz (Admin only)
- View All Quizzes
- Attempt Quiz
- Delete Quiz (Admin only)

---

## 🚀 Tech Stack

Frontend:
- React + TypeScript
- Axios
- React Router DOM

Backend:
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs
- CORS
- dotenv

Database:
- MongoDB Atlas

---

## 📁 Folder Structure

backend/
│
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── quizController.js
├── middleware/
│   ├── authMiddleware.js
│   └── adminMiddleware.js
├── models/
│   ├── User.js
│   └── Quiz.js
├── routes/
│   ├── authRoutes.js
│   └── quizRoutes.js
├── .env
└── server.js

frontend/
│
├── src/
│   ├── pages/
│   ├── components/
│   ├── services/
│   └── App.tsx
└── main.tsx

---

## ⚙️ Installation Guide

### 1️⃣ Clone Repository
# React + TypeScript + Vitegit clone https://github.com/yourusername/online-quiz.git


---

### 2️⃣ Backend Setup


cd backend
npm install
npm run dev


Create `.env` file:


PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key


---

### 3️⃣ Frontend Setup


cd frontend
npm install
npm run dev


Frontend runs on:

http://localhost:5173


Backend runs on:

http://localhost:5000


---

## 🔐 Authentication

After login, JWT token is stored in localStorage.

Protected routes require:


Authorization: Bearer <token>


Admin-only routes check:

user.role === "admin"


---

## 📌 API Endpoints

Auth Routes:

POST /api/auth/register
POST /api/auth/login


Quiz Routes:

GET /api/quizzes
GET /api/quizzes/:id
POST /api/quizzes (Admin only)
DELETE /api/quizzes/:id (Admin only)


---

# ❗ Common Errors & Fixes

---

## ❌ 1. 404 Not Found (Cannot GET /api/quizzes/:id)

🔎 Problem:
Route not registered in server.js

✅ Fix (server.js):

```js
app.use("/api/quizzes", require("./routes/quizRoutes"));
❌ 2. 403 Forbidden – "Admin access only"

🔎 Problem:
User role is not admin.

✅ Fix:
Make sure user in DB has:

"role": "admin"

Or register with:

{
  "name": "Admin",
  "email": "admin@gmail.com",
  "password": "123456",
  "role": "admin"
}
❌ 3. MongoDB Not Connected

🔎 Problem:
Wrong MONGO_URI in .env

✅ Correct format:

mongodb+srv://username:password@cluster.mongodb.net/quizDB

Also check:

mongoose.connect(process.env.MONGO_URI)
❌ 4. deleteQuiz is not defined

🔎 Problem:
Controller function not imported.

✅ Fix in quizRoutes.js:

const { deleteQuiz } = require("../controllers/quizController");
❌ 5. CORS Error

Add in server.js:

const cors = require("cors");
app.use(cors());
❌ 6. Token not working

Make sure frontend sends:

headers: {
  Authorization: `Bearer ${token}`
}
🌍 Deployment

Backend:

Render / Railway

Frontend:

Vercel / Netlify

Database:

MongoDB Atlas

👨‍💻 Author

Aman Kumar
Full Stack Web Developer
MERN Stack Developer


---

# 🔥 Optional Improvement (Add Badges)

You can add on top:

```md
![MERN Stack](https://img.shields.io/badge/MERN-Stack-green)
![JWT](https://img.shields.io/badge/Auth-JWT-blue)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
