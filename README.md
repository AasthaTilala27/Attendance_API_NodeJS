# 🧑‍💼 Employee Attendance API

A secure **Employee/Faculty Attendance REST API** built using Node.js, Express.js, MongoDB and JWT Authentication.

This project allows faculty members to register, log in, generate JWT tokens, mark employee attendance and retrieve attendance records by date.

---

## 🎯 Objective

To develop a secure Employee/Faculty Attendance REST API using backend technologies.

## ✨ Features

- 👤 Faculty Registration
- 🔐 Faculty Login
- 🔑 Password Hashing using bcryptjs
- 🎫 JWT Token Generation
- 🛡️ Protected Routes using Middleware
- 📝 Mark Employee Attendance
- 📅 Get Today's Attendance
- 🔍 Get Attendance by Specific Date
- 🚫 Prevent Duplicate Attendance on the Same Day
- 🗄️ MongoDB Database Integration

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend Runtime |
| Express.js | REST API Development |
| MongoDB | Database |
| Mongoose | MongoDB Object Modeling |
| JWT | Authentication |
| bcryptjs | Password Hashing |
| dotenv | Environment Variables |
| Postman | API Testing |

---

## 📁 Project Structure

```text
Attendance_api/
│
├── middleware/
│   └── auth.js
│
├── models/
│   ├── Attendance.js
│   └── Faculty.js
│
├── screenshots/
│   ├── register.png
│   ├── login.png
│   ├── jwt-authentication.png
│   ├── mark-attendance.png
│   ├── today-attendance.png
│   └── attendance-by-date.png
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open Project Folder

```bash
cd Attendance_api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 5. Start MongoDB

Make sure your MongoDB server is running.

### 6. Run Project

```bash
npm run dev
```

Server will run at:

`http://localhost:3000`

---

## 🔗 API Endpoints

| No. | Method | Endpoint | Description | Authentication |
|---|---|---|---|---|
| 1 | GET | `/` | Test API | No |
| 2 | POST | `/api/register` | Register Faculty | No |
| 3 | POST | `/api/login` | Faculty Login | No |
| 4 | POST | `/api/attendance` | Mark Attendance | Yes |
| 5 | GET | `/api/attendance/today` | Get Today's Attendance | Yes |
| 6 | GET | `/api/attendance?date=2026-12-08` | Get Attendance by Date | Yes |

---

## 🔐 Authentication

This project uses JSON Web Token (JWT) authentication.

1. Register a faculty account.
2. Login using email and password.
3. Generate and receive a JWT token.
4. Copy the token.
5. Add the token in Postman under Authorization → Bearer Token.
6. Access protected attendance routes.

---

## 🧪 API Testing Using Postman

All API endpoints are tested using **Postman**.

Testing includes:

- Faculty Registration
- Faculty Login
- JWT Token Generation
- Mark Attendance
- Get Today's Attendance
- Get Attendance by Date

### 📸 API Screenshots

#### 1. Register Faculty 

![Faculty Registration](screenshots/RegisterFaculty.png)

#### 2. Faculty Login

![Faculty Login](screenshots/LoginFaculty.png)

#### 3. Mark Attendance

![Mark Attendance](screenshots/MarkAttendance.png)

---

## 🗄️ Database

**Database Name:** `attendanceDB`

### Collections

- `faculties` – Stores faculty registration details.
- `attendances` – Stores employee attendance records.

---

## 🔒 Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Protected routes are secured using authentication middleware.
- Environment variables are stored in `.env`.
- Sensitive files are excluded using `.gitignore`.

---

## 👩‍💻 Developer

**Aastha Tilala**

Computer Engineering Student

**Project:** Employee Attendance API

---

⭐ If you find this project useful, don't forget to star the repository!
