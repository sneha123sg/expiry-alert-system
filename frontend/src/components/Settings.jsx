import React, { useState, useEffect } from "react";
import axios from "axios";
import { ImUser } from "react-icons/im";
import { FaUserEdit, FaLock } from "react-icons/fa";
import "./Settings.css";

function Settings() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/users/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setEmail(res.data.email);
      setName(res.data.name);
    } catch (err) {
      console.log(err);
    }
  };

  const updateProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/api/users/profile",
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const user = JSON.parse(localStorage.getItem("user"));

      user.name = name;

      localStorage.setItem("user", JSON.stringify(user));

      // Tell Navbar that username changed
      window.dispatchEvent(new Event("userUpdated"));
      alert("Profile updated successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Error updating profile");
    }
  };

  const changePassword = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/api/users/change-password",
        {
          oldPassword,
          newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Password changed successfully");

      setOldPassword("");
      setNewPassword("");
    } catch (err) {
      alert(err.response?.data?.message || "Error changing password");
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-card">
        <div className="profile-section">
          <div className="profile-avatar">
            <ImUser />
          </div>

          <h2>Account Settings</h2>
          <p>Manage your account information securely.</p>
        </div>

        {/* Email */}

        <div className="input-group">
          <label>Email Address</label>

          <input
            className="settings-input disabled-input"
            type="email"
            value={email}
            disabled
          />

          <small>Email address cannot be changed.</small>
        </div>

        {/* Name */}

        <div className="input-group">
          <label>Full Name</label>

          <input
            className="settings-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button className="settings-btn" onClick={updateProfile}>
            <FaUserEdit /> Update Name
          </button>
        </div>

        <hr />

        <div className="password-section">
          <h3>
            <FaLock /> Change Password
          </h3>

          <input
            className="settings-input"
            type="password"
            placeholder="Current Password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
          />

          <input
            className="settings-input"
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <button
            className="settings-btn password-btn"
            onClick={changePassword}
          >
            Change Password
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
