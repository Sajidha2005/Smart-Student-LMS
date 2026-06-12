import { useEffect, useState } from "react";
import API from "../services/api";
import "./../styles/profile.css";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));

    if (loggedUser?._id) {
      fetchProfile(loggedUser._id);
    }
  }, []);

  const fetchProfile = async (id) => {
    try {
      const res = await API.get(`/users/${id}`);
      setUser(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!user) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <div className="profile-page">
      <div className="profile-card">

        <div className="profile-avatar">
          {user.name?.charAt(0)}
        </div>

        <h2>{user.name}</h2>
        <p>{user.email}</p>

        <div className="profile-info">
          <div>
            <strong>Role</strong>
            <p>{user.role}</p>
          </div>

          <div>
            <strong>Joined</strong>
            <p>{new Date(user.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <button className="edit-btn">
          Edit Profile
        </button>
      </div>
    </div>
  );
}

export default Profile;