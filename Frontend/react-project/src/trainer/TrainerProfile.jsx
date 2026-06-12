import { useEffect, useState } from "react";

function TrainerProfile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("user"));
      setUser(data);
    } catch (err) {
      console.log(err);
    }
  }, []);

  if (!user) {
    return (
      <h3 style={{ padding: "20px", color: "#4f46e5" }}>
        Loading profile...
      </h3>
    );
  }

  return (
    <div style={pageStyle}>

      <div style={cardStyle}>

        {/* AVATAR */}
        <div style={avatar}>
          {user.name?.charAt(0).toUpperCase()}
        </div>

        <h1 style={{ marginBottom: "10px" }}>
          👨‍🏫 Trainer Profile
        </h1>

        <div style={infoBox}>
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Role:</b> {user.role}</p>
        </div>

        <button style={btn}>
          Edit Profile
        </button>

      </div>

    </div>
  );
}

export default TrainerProfile;

/* ================= STYLES ================= */

const pageStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f3f4f6"
};

const cardStyle = {
  width: "350px",
  background: "white",
  padding: "25px",
  borderRadius: "15px",
  textAlign: "center",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
};

const avatar = {
  width: "70px",
  height: "70px",
  borderRadius: "50%",
  background: "#4f46e5",
  color: "white",
  fontSize: "28px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  margin: "0 auto 15px auto",
  fontWeight: "bold"
};

const infoBox = {
  textAlign: "left",
  marginTop: "15px",
  lineHeight: "1.8",
  color: "#374151"
};

const btn = {
  marginTop: "20px",
  width: "100%",
  padding: "10px",
  background: "#4f46e5",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold"
};