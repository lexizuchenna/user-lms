import { useState } from "react";
import { Link } from "react-router-dom";

export default function Home({ students, onDelete }) {
  const [search, setSearch] = useState("");

  return (
    <div className="container">
      <section className="page active">
        <div className="header">
          <h1>Student Dashboard</h1>
          <Link to="/create" className="primary-btn">
            Add New Student
          </Link>
        </div>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students
                .filter(
                  (x) =>
                    x.name.toLowerCase().includes(search.toLowerCase()) ||
                    x.email.toLowerCase().includes(search.toLowerCase())
                )
                .map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.phone}</td>
                    <td style={{ display: "flex" }}>
                      <Link to={`/edit?id=${student.id}`} class="edit-btn">
                        Edit
                      </Link>
                      <button
                        onClick={() => onDelete(student.id, student.name)}
                        class="delete-btn"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
