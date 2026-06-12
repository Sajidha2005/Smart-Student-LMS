import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./auth.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    try {
      const res = await API.post("/auth/login", formData);

      // 🔥 JWT TOKEN STORE (IMPORTANT)
      localStorage.setItem("token", res.data.token);

      // user info store
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      alert(res.data.message);

      const role = res.data.user.role;

      // redirect based on role
      if (role === "student") {
        navigate("/student/dashboard");
      } 
      else if (role === "trainer") {
        navigate("/trainer/dashboard");
      } 
      else if (role === "admin") {
        navigate("/admin/dashboard");
      }

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return (
    <div className="auth-page">

      <div className="container">

        <div className="card">

          <h1>Login</h1>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
          />

          <button className="btn" onClick={handleSubmit}>
            Login
          </button>

          <p>
            Don't have an account?
            <Link to="/register"> Register</Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;