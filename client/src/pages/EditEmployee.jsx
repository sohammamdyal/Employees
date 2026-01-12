import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    phone: ""
  });

  useEffect(() => {
    fetch(`http://localhost:5000/api/employees/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then((res) => res.json())
      .then(setForm);
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch(`http://localhost:5000/api/employees/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
      body: JSON.stringify(form)
    });

    navigate("/employees");
  };

  return (
    <div className="container mt-4">
      <h3>Edit Employee</h3>

      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" name="name" value={form.name} onChange={handleChange} />
        <input className="form-control mb-2" name="email" value={form.email} onChange={handleChange} />
        <input className="form-control mb-2" name="department" value={form.department} onChange={handleChange} />
        <input className="form-control mb-2" name="phone" value={form.phone} onChange={handleChange} />

        <button className="btn btn-primary">Update</button>
      </form>
    </div>
  );
}
