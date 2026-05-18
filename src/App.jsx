import { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./pages/home.jsx";
import Create from "./pages/create.jsx";
import Edit from "./pages/edit.jsx";
import { useEffect } from "react";

export default function App() {
  const [students, setStudents] = useState(
    JSON.parse(localStorage.getItem("students") || "[]")
  );

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  function createStudent(student) {
    setStudents((prev) => [student, ...prev]);
  }

  function editStudent(student, callback) {
    setStudents((prev) => {
      const oldData = [...prev];

      const index = oldData.findIndex((x) => x.id == student.id);

      if (index != -1) oldData[index] = student;

      return oldData;
    });

    callback();
  }

  function deleteStudent(id, name) {
    if (confirm(`Are you sure you want to delete ${name}`)) {
      setStudents((prev) => prev.filter((x) => x.id != id));
    }
  }

  let router = createBrowserRouter([
    {
      path: "/",
      element: <Home students={students} onDelete={deleteStudent} />,
    },
    { path: "/create", element: <Create onCreate={createStudent} /> },
    {
      path: "/edit",
      element: <Edit students={students} onEdit={editStudent} />,
    },
  ]);

  return <RouterProvider router={router} />;
}
