import React, { useState, useEffect } from "react";
import Home from "./Home.js";
import Construction from "./Construction.js";
import Electrical from "./Electrical.js";
import Remodelling from "./Remodelling.js";
import Plumbing from "./Plumbing.js";
import BookNow from "./BookNow.js";
import AdminLogin from "./AdminLogin.js";
import AdminDashboard from "./AdminDashboard.js";
import './App.css';


function App() {
  const [page, setPage] = useState("home");
  const [submissions, setSubmissions] = useState([]);
  const [submissionCount, setSubmissionCount] = useState(1);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("submissions"));
    if (saved) setSubmissions(saved);
  }, []);

  const handleAddSubmission = (formData) => {
    const newSubmission = { ...formData, counter: submissionCount };

    const updated = [...submissions, newSubmission];
    setSubmissions(updated);
    localStorage.setItem("submissions", JSON.stringify(updated));

    setSubmissionCount(submissionCount + 1);
  };

  const handleDeleteSubmission = (id) => {
    const updated = submissions.filter(sub => sub.counter !== id);
    setSubmissions(updated);
    localStorage.setItem("submissions", JSON.stringify(updated));
  };

  return (
    <div className="App">
      <nav className="NavigationBar">
        <p><b>TotalCare Services</b></p>
        <div className="NavButtons">
          <button className="NavButton" onClick={() => setPage("home")}>Home</button>
          <button className="NavButton" onClick={() => setPage("construction")}>Construction</button>
          <button className="NavButton" onClick={() => setPage("electrical")}>Electrical</button>
          <button className="NavButton" onClick={() => setPage("remodelling")}>Remodelling</button>
          <button className="NavButton" onClick={() => setPage("plumbing")}>Plumbing</button>
          <button className="BookButton" onClick={() => setPage("book")}>Book Now!</button>
        </div>
      </nav>


      {page === "home" && <Home />}
      {page === "construction" && <Construction />}
      {page === "electrical" && <Electrical />}
      {page === "remodelling" && <Remodelling />}
      {page === "plumbing" && <Plumbing />}
      {page === "book" && <BookNow onsubmit={handleAddSubmission} />}
      {page === "admin-login" && <AdminLogin onLogin={() => setPage("admin-dashboard")} />}
      {page === "admin-dashboard" && (<AdminDashboard submissions={submissions} onLogout={() => setPage("home")} onDelete={handleDeleteSubmission}/>)}
      
      <footer className="Footer">
        {page !== "admin-login" && page !== "admin-dashboard" && (
          <button className="AdminLinkButton" onClick={() => setPage("admin-login")}>Admin Login (Staff Only)</button>
        )}
      </footer>
    </div>
  );
}

export default App;