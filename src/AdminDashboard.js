import React from "react";
import './App.css';

const AdminDashboard = ({ submissions, onLogout, onDelete }) => {
  const sortedSubmissions = [...submissions].sort((a, b) => a.counter - b.counter);

  return (
    <div className="AdminDashboard graphBackground">
        <div className="AdminDashboard1 graphBackground">
            <h2>Admin Dashboard</h2>
            <button onClick={onLogout} className="LogoutButton">Logout</button>
            
            {sortedSubmissions.length === 0 ? (
              <p style={{ marginLeft: "40px", fontSize: "24px" }}>No forms have been submitted yet.</p>
            ) : (
              <div className="SubmissionsList">
                {sortedSubmissions.map((sub) => (
                  <div key={sub.counter} className="SubmissionCard">
                    <p><strong>Tracking ID:</strong> {sub.counter}</p>
                    <p><strong>Service Type:</strong> {sub.service}</p>
                    <p><strong>Name:</strong> {sub.name}</p>
                    <p><strong>Email:</strong> {sub.email}</p>
                    <p><strong>Phone:</strong> {sub.phone}</p>
                    <p><strong>Specifications:</strong></p>
                    <p className="SpecsBox">{sub.specs}</p>
                    <button className="DeleteButton" onClick={() => onDelete(sub.counter)}>Delete</button>
                  </div>
                ))}
              </div>
            )}
        </div>
    </div>
  );
};

export default AdminDashboard;
