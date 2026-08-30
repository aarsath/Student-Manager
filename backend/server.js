require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentdb';

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')));

// This schema creates the students collection when the first student is added.
const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  course: String,
  status: String
});

const Student = mongoose.model('Student', studentSchema);

// CREATE: insert one student
app.post('/api/students', async (req, res) => {
  try {
    const newStudent = new Student({
      name: req.body.name,
      age: req.body.age,
      course: req.body.course,
      status: req.body.status
    });

    const savedStudent = await newStudent.save();
    res.status(201).json(savedStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// CREATE: insert many students
app.post('/api/students/sample', async (_req, res) => {
  try {
    const students = await Student.insertMany([
      { name: 'Asha', age: 21, course: 'MERN Stack', status: 'active' },
      { name: 'Rahul', age: 23, course: 'Python', status: 'completed' },
      { name: 'Meera', age: 19, course: 'MERN Stack', status: 'active' }
    ]);

    res.status(201).json(students);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// READ: fetch all students
app.get('/api/students', async (_req, res) => {
  const students = await Student.find();
  res.json(students);
});

// READ: fetch only MERN Stack students
app.get('/api/students/mern', async (_req, res) => {
  const students = await Student.find({ course: 'MERN Stack' });
  res.json(students);
});

// UPDATE ONE: change one student's status to completed
app.patch('/api/students/:id/complete', async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    { status: 'completed' },
    { new: true }
  );
  res.json(student);
});

// UPDATE MANY: complete every active MERN Stack student
app.patch('/api/students/complete-mern', async (_req, res) => {
  const result = await Student.updateMany(
    { course: 'MERN Stack', status: 'active' },
    { status: 'completed' }
  );
  res.json(result);
});

// DELETE ONE: delete one student by id
app.delete('/api/students/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: 'Student deleted' });
});

// DELETE ALL: practice only
app.delete('/api/students', async (_req, res) => {
  await Student.deleteMany({});
  res.json({ message: 'All students deleted' });
});

// QUERY OPERATORS: each route shows one simple MongoDB query.
app.get('/api/operators/gt', async (_req, res) => {
  const students = await Student.find({ age: { $gt: 20 } });
  res.json(students);
});

app.get('/api/operators/lt', async (_req, res) => {
  const students = await Student.find({ age: { $lt: 22 } });
  res.json(students);
});

app.get('/api/operators/in', async (_req, res) => {
  const students = await Student.find({ course: { $in: ['MERN Stack', 'Python'] } });
  res.json(students);
});

app.get('/api/operators/and', async (_req, res) => {
  const students = await Student.find({
    $and: [{ age: { $gt: 20 } }, { status: 'active' }]
  });
  res.json(students);
});

app.get('/api/operators/or', async (_req, res) => {
  const students = await Student.find({
    $or: [{ course: 'MERN Stack' }, { status: 'completed' }]
  });
  res.json(students);
});

app.get('/api/operators/exists', async (_req, res) => {
  const students = await Student.find({ status: { $exists: true } });
  res.json(students);
});

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected: studentdb');
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => console.log(error));
