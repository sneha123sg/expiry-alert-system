import React, { useState, useEffect } from "react";
import axios from "axios";
import { ImUser } from "react-icons/im";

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

      const res = await axios.get("http://localhost:5000/api/auth/profile", {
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
        "http://localhost:5000/api/auth/profile",
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Profile updated successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  const changePassword = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/api/auth/change-password",
        {
          oldPassword,
          newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Password changed successfully");

      setOldPassword("");
      setNewPassword("");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="content">
      <h3>Settings</h3>
      <p>Manage your account settings and preferences</p>

      <label>
        <ImUser /> Email Address
      </label>

      <input type="email" value={email} readOnly />

      <small>Email cannot be changed</small>

      <br />
      <br />

      <label>
        <ImUser /> Full Name
      </label>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={updateProfile}>Update Name</button>

      <br />
      <br />

      <label>Password</label>

      <input
        type="password"
        placeholder="Enter old password"
        value={oldPassword}
        onChange={(e) => setOldPassword(e.target.value)}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Enter new password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />

      <button onClick={changePassword}>
        Change Password
      </button>
    </div>
  );
}

export default Settings;