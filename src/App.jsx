import { useState, useEffect } from "react";
import Login from "./Login";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [students, setStudents] = useState([]);
  const [deletedStudent, setDeletedStudent] = useState(null);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [subject, setSubject] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (isLoggedIn) fetchStudents();
  }, [isLoggedIn]);

  const fetchStudents = () => {
    fetch("http://localhost:3000/students")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  };

  const addStudent = () => {
    if (!name || !age || !subject) {
      alert("সব field পূরণ করো! ❌");
      return;
    }
    if (editId) {
      fetch(`http://localhost:3000/students/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age, subject }),
      }).then(() => {
        fetchStudents();
        setName("");
        setAge("");
        setSubject("");
        setEditId(null);
      });
    } else {
      fetch("http://localhost:3000/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age, subject }),
      }).then(() => {
        fetchStudents();
        setName("");
        setAge("");
        setSubject("");
      });
    }
  };

  const editStudent = (student) => {
    setEditId(student._id);
    setName(student.name);
    setAge(student.age);
    setSubject(student.subject);
  };

  const deleteStudent = (student) => {
    fetch(`http://localhost:3000/students/${student._id}`, {
      method: "DELETE",
    }).then(() => {
      fetchStudents();
      setDeletedStudent(student);
      setTimeout(() => setDeletedStudent(null), 10000);
    });
  };

  const restoreStudent = () => {
    fetch("http://localhost:3000/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: deletedStudent.name,
        age: deletedStudent.age,
        subject: deletedStudent.subject,
      }),
    }).then(() => {
      fetchStudents();
      setDeletedStudent(null);
    });
  };

  const logout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()),
  );

  // Login page দেখাও
  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <div className="flex justify-between items-center w-80 mb-8">
        <h1 className="text-4xl font-bold">Students List</h1>
        <button
          onClick={logout}
          className="bg-red-500 px-3 py-2 rounded font-bold hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Search Box */}
      <input
        className="w-80 bg-gray-700 p-3 rounded-lg mb-6 text-white"
        placeholder="🔍 নাম দিয়ে খোঁজো..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Restore Notification */}
      {deletedStudent && (
        <div className="bg-yellow-600 p-4 rounded-lg mb-4 w-80 flex justify-between items-center">
          <p>{deletedStudent.name} delete হয়েছে!</p>
          <button
            onClick={restoreStudent}
            className="bg-white text-yellow-600 px-3 py-1 rounded font-bold"
          >
            Restore ↩️
          </button>
        </div>
      )}

      {/* Add/Edit Student Form */}
      <div className="bg-gray-800 p-6 rounded-lg mb-8 w-80">
        <h2 className="text-xl font-bold mb-4">
          {editId ? "✏️ Edit Student" : "➕ Add Student"}
        </h2>
        <input
          className="w-full bg-gray-700 p-2 rounded mb-3"
          placeholder="নাম"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="w-full bg-gray-700 p-2 rounded mb-3"
          placeholder="বয়স"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          className="w-full bg-gray-700 p-2 rounded mb-3"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
        <button
          onClick={addStudent}
          className={`w-full p-2 rounded font-bold ${
            editId
              ? "bg-blue-500 hover:bg-blue-600"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {editId ? "Update ✅" : "Add Student +"}
        </button>
      </div>

      {/* Students List */}
      {filteredStudents.map((student) => (
        <div
          key={student._id}
          className="bg-gray-800 p-4 rounded-lg mb-4 w-80 flex justify-between items-start"
        >
          <div>
            <h2 className="text-xl font-bold">{student.name}</h2>
            <p>Age: {student.age}</p>
            <p>Subject: {student.subject}</p>
          </div>
          <div className="flex gap-2 ml-4">
            <button
              onClick={() => editStudent(student)}
              className="bg-blue-500 px-3 py-2 rounded font-bold hover:bg-blue-600"
            >
              ✏️
            </button>
            <button
              onClick={() => deleteStudent(student)}
              className="bg-red-500 px-3 py-2 rounded font-bold hover:bg-red-600"
            >
              🗑️
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
