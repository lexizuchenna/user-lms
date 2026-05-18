import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

export default function Edit({ students, onEdit }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const id = params.get("id");

  useEffect(() => {
    const student = students.find((x) => x.id == id);

    if (student) setFormData(student);
  }, []);

  const handleInput = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) return;

    onEdit(formData, () => navigate("/"));
  }

  return (
    <div className="container">
      <section className="page active">
        <div className="form-card">
          <h2>Edit Student</h2>

          <form onSubmit={handleSubmit}>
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
                Update Student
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
