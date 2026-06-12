import { useEffect, useState } from "react";
import API from "../services/api";

function ManageUsers() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const token = localStorage.getItem("token");

    const res = await API.get("/admin/users", {
      headers: { Authorization: `Bearer ${token}` }
    });

    setUsers(res.data);
  };

  const deleteUser = async (id) => {
    const token = localStorage.getItem("token");

    await API.delete(`/admin/users/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <h2>👥 Manage Users</h2>

      {users.map(user => (
        <div key={user._id} style={box}>
          <div>
            <b>{user.name}</b> - {user.role}
            <p>{user.email}</p>
          </div>

          <button onClick={() => deleteUser(user._id)} style={btn}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default ManageUsers;

const box = {
  background: "white",
  padding: "10px",
  marginTop: "10px",
  display: "flex",
  justifyContent: "space-between",
  borderRadius: "8px"
};

const btn = {
  background: "red",
  color: "white",
  border: "none",
  padding: "8px"
};