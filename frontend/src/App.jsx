import { useEffect, useState } from 'react';

// Empty locally. Add VITE_API_URL on Vercel after deploying the backend.
const API_URL = import.meta.env.VITE_API_URL || '';

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState('');
  const [status, setStatus] = useState('active');
  const [message, setMessage] = useState('');

  // Read all students from MongoDB.
  async function getAllStudents() {
    const response = await fetch(`${API_URL}/api/students`);
    const data = await response.json();
    setStudents(data);
    setMessage(`${data.length} student(s) found.`);
  }

  // Insert one student.
  async function addStudent(event) {
    event.preventDefault();

    const newStudent = {
      name: name,
      age: Number(age),
      course: course,
      status: status
    };

    const response = await fetch(`${API_URL}/api/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newStudent)
    });

    if (response.ok) {
      setName('');
      setAge('');
      setCourse('');
      setStatus('active');
      setMessage('Student added successfully.');
      getAllStudents();
    } else {
      setMessage('Student was not added. Fill all fields.');
    }
  }

  // Insert sample students.
  async function addSampleStudents() {
    await fetch(`${API_URL}/api/students/sample`, { method: 'POST' });
    setMessage('Sample students added.');
    getAllStudents();
  }

  // Read MERN Stack students only.
  async function getMernStudents() {
    const response = await fetch(`${API_URL}/api/students/mern`);
    const data = await response.json();
    setStudents(data);
    setMessage(`${data.length} MERN Stack student(s) found.`);
  }

  // Update one student.
  async function completeStudent(id) {
    await fetch(`${API_URL}/api/students/${id}/complete`, { method: 'PATCH' });
    setMessage('Student marked as completed.');
    getAllStudents();
  }

  // Update many students.
  async function completeMernStudents() {
    await fetch(`${API_URL}/api/students/complete-mern`, { method: 'PATCH' });
    setMessage('Active MERN students marked as completed.');
    getAllStudents();
  }

  // Delete one student.
  async function deleteStudent(id) {
    const answer = window.confirm('Delete this student?');
    if (!answer) return;

    await fetch(`${API_URL}/api/students/${id}`, { method: 'DELETE' });
    setMessage('Student deleted.');
    getAllStudents();
  }

  // Delete all students for practice.
  async function deleteAllStudents() {
    const answer = window.confirm('Delete all students?');
    if (!answer) return;

    await fetch(`${API_URL}/api/students`, { method: 'DELETE' });
    setMessage('All students deleted.');
    getAllStudents();
  }

  // Show results for a MongoDB query operator.
  async function runOperator(operatorName) {
    const response = await fetch(`${API_URL}/api/operators/${operatorName}`);
    const data = await response.json();
    setStudents(data);
    setMessage(`Showing ${data.length} result(s) for $${operatorName}.`);
  }

  useEffect(() => {
    getAllStudents();
  }, []);

  return (
    <main className="container">
      <h1>Student Manager</h1>
      <p className="subtitle">MongoDB database: studentdb</p>

      <section className="card">
        <h2>Add Student</h2>
        <form onSubmit={addStudent}>
          <input placeholder="Name" value={name} onChange={(event) => setName(event.target.value)} required />
          <input type="number" placeholder="Age" value={age} onChange={(event) => setAge(event.target.value)} required />
          <input placeholder="Course" value={course} onChange={(event) => setCourse(event.target.value)} required />
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="inactive">Inactive</option>
          </select>
          <button type="submit">Add Student</button>
        </form>
      </section>

      <section className="toolbar">
        <button onClick={getAllStudents}>Show All</button>
        <button onClick={getMernStudents}>MERN Students</button>
        <button onClick={addSampleStudents}>Add Sample Data</button>
        <button className="danger" onClick={deleteAllStudents}>Delete All</button>
      </section>

      <section className="card">
        <h2>Query Operators</h2>
        <p>Click a button to practise a MongoDB query.</p>
        <div className="operator-buttons">
          <button onClick={() => runOperator('gt')}>$gt: Age greater than 20</button>
          <button onClick={() => runOperator('lt')}>$lt: Age less than 22</button>
          <button onClick={() => runOperator('in')}>$in: MERN or Python</button>
          <button onClick={() => runOperator('and')}>$and: Age and status</button>
          <button onClick={() => runOperator('or')}>$or: Course or status</button>
          <button onClick={() => runOperator('exists')}>$exists: Status field</button>
        </div>
      </section>

      <section className="card">
        <div className="heading">
          <h2>Students</h2>
          <button onClick={completeMernStudents}>Complete MERN Students</button>
        </div>
        <p className="success">{message}</p>

        {students.length === 0 && <p>No students found.</p>}

        {students.map((student) => (
          <article className="student" key={student._id}>
            <strong>{student.name}</strong> - {student.age} years old
            <div>{student.course} - <span className="badge">{student.status}</span></div>
            <div className="row">
              <button onClick={() => completeStudent(student._id)}>Complete</button>
              <button className="danger" onClick={() => deleteStudent(student._id)}>Delete</button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;
