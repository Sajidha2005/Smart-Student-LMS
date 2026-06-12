import { useState } from "react";
import API from "../services/api";

function CreateCourse() {
  const [form, setForm] = useState({
    title: "",
    instructor: "",
    duration: "",
    description: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await API.post("/trainer/courses", form);

      alert("🎉 Course Created Successfully");

      setForm({
        title: "",
        instructor: "",
        duration: "",
        description: ""
      });

    } catch (err) {
      alert(err.response?.data?.message || "Error creating course");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>

      <div style={cardStyle}>

        <h2 style={titleStyle}>➕ Create Course</h2>

        <form onSubmit={submit}>

          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Course Title"
            style={inputStyle}
            required
          />

          <input
            name="instructor"
            value={form.instructor}
            onChange={handleChange}
            placeholder="Instructor Name"
            style={inputStyle}
            required
          />

          <input
            name="duration"
            value={form.duration}
            onChange={handleChange}
            placeholder="Duration (e.g. 3 Weeks)"
            style={inputStyle}
            required
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Course Description"
            style={{ ...inputStyle, height: "100px", resize: "none" }}
            required
          />

          <button
            type="submit"
            style={{
              ...buttonStyle,
              opacity: loading ? 0.7 : 1,
              cursor: loading ? "not-allowed" : "pointer"
            }}
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Course"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default CreateCourse;

/* ================= INLINE STYLES ================= */

const pageStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f3f4f6"
};

const cardStyle = {
  width: "420px",
  background: "white",
  padding: "30px",
  borderRadius: "15px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
};

const titleStyle = {
  textAlign: "center",
  marginBottom: "20px",
  color: "#111827"
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  border: "1px solid #ddd",
  borderRadius: "10px",
  outline: "none",
  fontSize: "14px"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  background: "#4f46e5",
  color: "white",
  border: "none",
  borderRadius: "10px",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "0.3s"
};