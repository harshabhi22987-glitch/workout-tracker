# 🏋️ Workout Tracker

A backend application built to help users manage their workouts, exercises, and fitness routines. It provides secure user authentication and RESTful APIs for managing workout plans and exercise records.

## 🚀 Features

- **User Authentication:** Signup and signin using JWT authentication.
- **Password Security:** Password hashing using bcrypt.
- **Workout Management:** Create, retrieve, update, and manage workout plans.
- **Exercise Management:** Manage exercises with different categories.
- **Workout Status:** Track workout status such as Pending, Completed, and Cancelled.
- **Exercise Categories:** Organize exercises into Cardio, Strength, and Flexibility.
- **Database Management:** Store and manage application data using PostgreSQL and Prisma ORM.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| PostgreSQL | Relational database |
| Prisma ORM | Database management |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Postman | API testing |

## 📁 Project Structure

```text
Workout-Tracker/
│
├── controllers/
│   ├── auth.js
│   ├── exercise.js
│   ├── workout.js
│   └── workoutexercise.js
│
├── middleware/
│   └── auth.js
│
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.js
│
├── routes/
│   ├── exercise.js
│   ├── user.js
│   ├── workout.js
│   └── workoutexercise.js
│
├── test/
├── db.js
├── index.js
├── package.json
└── .gitignore
```

## ⚙️ Installation & Setup

**1. Clone the repository**

```bash
git clone <YOUR_REPOSITORY_URL>
```

**2. Navigate to the project folder**

```bash
cd Workout-Tracker
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file and configure the required database connection and authentication secrets.

```env
DATABASE_URL="your_postgresql_connection_url"
JWT_SECRET="your_secret_key"
```

**5. Generate Prisma Client**

```bash
npx prisma generate
```

**6. Run database migrations**

```bash
npx prisma migrate dev
```

**7. Start the application**

Run the start command defined in `package.json`.

## 🗄️ Database Models

The application uses Prisma ORM with PostgreSQL.

- **User:** Stores user information and authentication details.
- **Workout:** Stores workout plans and their status.
- **Exercise:** Stores exercise information and categories.
- **WorkoutExercise:** Connects workouts with exercises.

## 🔐 Authentication

The application uses JSON Web Tokens (JWT) to authenticate users and protect routes.

Passwords are hashed using bcryptjs before being stored in the database.

## 🧪 API Testing

APIs can be tested using Postman by sending HTTP requests with the required headers and request bodies.

## 👨‍💻 Author

**Harsh Abhinandan**

Computer Science Student | Backend Developer

---

⭐ If you find this project useful, consider giving it a star!