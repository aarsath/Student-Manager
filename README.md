# StudentDB MongoDB CRUD Practice

A beginner full-stack app for learning MongoDB. It uses Express and Mongoose for the backend and React + Vite for the frontend.

## Project structure

```
frontend/             # React + Vite browser application
  src/
    App.jsx
    main.jsx
backend/              # Node.js, Express, and MongoDB code
  server.js
  package.json
  .env.example
```

## Run the project

1. Install and start [MongoDB Community Server](https://www.mongodb.com/try/download/community), or use a MongoDB Atlas connection string.
2. Copy `backend/.env.example` to `backend/.env`. Change `MONGODB_URI` if needed.
3. Start the backend in one terminal:

```bash
cd backend
npm.cmd install
npm.cmd start
```

4. Start the React frontend in a second terminal:

```bash
cd frontend
npm.cmd install
npm.cmd run dev
```

5. Open the URL Vite shows, normally `http://localhost:5173`.

## Deploy online

Use MongoDB Atlas for the database, Render for the backend, and Vercel for the React frontend.

### 1. Put the project on GitHub

Create a GitHub repository and push this project. Do not upload `backend/.env` because it contains your database connection string.

### 2. Create an online MongoDB database

1. Create a free cluster in MongoDB Atlas.
2. Create a database user with a username and password.
3. In **Network Access**, allow the IP address of your backend host. For a simple learning project, you can use `0.0.0.0/0`; do not use this for a production project.
4. Copy the connection string, then add the database name at the end:

```text
mongodb+srv://USERNAME:PASSWORD@cluster-name.mongodb.net/studentdb
```

### 3. Deploy the backend on Render

1. On Render, choose **New > Web Service** and select your GitHub repository.
2. Set **Root Directory** to `backend`.
3. Set **Build Command** to `npm install`.
4. Set **Start Command** to `npm start`.
5. Add an environment variable named `MONGODB_URI` and paste the Atlas connection string.
6. Deploy. Copy the URL Render gives you, for example `https://student-api.onrender.com`.

### 4. Deploy the frontend on Vercel

1. On Vercel, choose **Add New > Project** and import the same GitHub repository.
2. Set **Root Directory** to `frontend`.
3. Vercel detects Vite. The build command is `npm run build` and output directory is `dist`.
4. Add this Vercel environment variable:

```text
VITE_API_URL=https://student-api.onrender.com
```

Use your own Render URL. Deploy the project, then open the Vercel URL.

## MongoDB concepts

- A **database** is a container for related data. This project uses `studentdb`.
- A **collection** is like a table, but it stores flexible JSON-like documents. This project uses `students`.
- A **document** is one record, for example `{ name: 'Asha', age: 21 }`.
- CRUD means **Create, Read, Update, Delete**.

## MongoDB shell commands

```javascript
use studentdb
db.createCollection('students')

db.students.insertOne({ name: 'Asha Sharma', age: 21, course: 'MERN Stack', status: 'active' })
db.students.insertMany([
  { name: 'Rahul Kumar', age: 23, course: 'Python', status: 'completed' },
  { name: 'Meera Singh', age: 19, course: 'MERN Stack', status: 'active' }
])

db.students.find()
db.students.find({ course: 'MERN Stack' })
db.students.updateOne({ name: 'Asha Sharma' }, { $set: { status: 'completed' } })
db.students.updateMany({ course: 'MERN Stack' }, { $set: { status: 'completed' } })
db.students.deleteOne({ name: 'Rahul Kumar' })
db.students.deleteMany({}) // Practice only: deletes all documents
```

## Query operators

```javascript
db.students.find({ age: { $gt: 20 } })
db.students.find({ age: { $lt: 22 } })
db.students.find({ course: { $in: ['MERN Stack', 'Python'] } })
db.students.find({ $and: [{ age: { $gt: 20 } }, { status: 'active' }] })
db.students.find({ $or: [{ course: 'MERN Stack' }, { status: 'completed' }] })
db.students.find({ status: { $exists: true } })
```

## Real-world use case: Library system

A library can store books in a `books` collection. Each document might contain `title`, `author`, `category`, and `available`. A library can insert a new book, search by category or author, and update `available` when a book is borrowed. This is an example of applying the same CRUD pattern used in the StudentDB app.
