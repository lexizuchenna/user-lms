import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Create({ onCreate }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  function createStudent(e) {
    e.preventDefault();

    const student = {
      ...formData,
      id: new Date().getTime(),
    };

    onCreate(student);

    setFormData({
      name: "",
      email: "",
      phone: "",
    });

    navigate("/");
  }

  const handleInput = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <div className="container">
      <section className="page active">
        <div className="form-card">
          <h2>Add Student</h2>

          <form onSubmit={createStudent}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                value={formData.name}
                type="text"
                name="name"
                onChange={handleInput}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                value={formData.email}
                type="email"
                name="email"
                onChange={handleInput}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input
                onChange={handleInput}
                value={formData.phone}
                type="text"
                name="phone"
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="primary-btn">
                Save Student
              </button>

              <Link to="/" type="button" className="secondary-btn">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
