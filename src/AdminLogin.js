import React, { useState } from "react";
import './App.css';

const AdminLogin = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "password123") {
      onLogin();
    } else {
      alert("Invalid credentials. Try admin / admin.");
    }
  };

  return (
    <div className="AdminLogin graphBackground">
        <div className="AdminLogin1 graphBackground">
            <h2>Admin Login</h2>
            <form onSubmit={handleLogin} className="BookingForm">
              <div className="formGroup">
                <label>Username:</label>
                <input type="text" required value={username} onChange={(e) => setUsername(e.target.value)}/>
              </div>
              <div className="formGroup">
                <label>Password:</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}/>
              </div>
              <button type="submit" className="SubmitButton">Login</button>
            </form>
        </div>
    </div>
  );
};

export default AdminLogin;
