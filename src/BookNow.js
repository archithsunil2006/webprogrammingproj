import React, { useState } from "react";
import './App.css';

const BookNow = ({ onsubmit }) => {
  const [service, setService] = useState("Construction");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [specs, setSpecs] = useState("");
  const[phone,setPhone]=useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    //Valid Phone number
    if (phone.length !== 10 || isNaN(phone)) {
      alert("Enter valid 10-digit phone number");
      return;
    }
    onsubmit({ service, name, email, phone, specs });
    alert("Form submitted successfully!");
    setName("");
    setEmail("");
    setSpecs("");
    setPhone("");
  };

  return (
    <div className="BookNow graphBackground">
        <div className="BookNow1 graphBackground">
            <h2>Book a Service</h2>
            <form onSubmit={handleSubmit} className="BookingForm">
              <div className="formGroup">
                <label>Type of Service:</label>

                <select value={service} onChange={(e) => setService(e.target.value)}>
                  <option value="Construction">Construction</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Remodelling">Remodelling</option>
                  <option value="Plumbing">Plumbing</option>
                </select>
              </div>



              <div className="formGroup">
                <label>Name:</label>
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)}/>
              </div>

              <div className="formGroup">
                <label>Email:</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}/>
              </div>

              <div className="formGroup">
                <label>Phone Number:</label>
                <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)}/>
              </div>


              <div className="formGroup">
                <label>Specification of Service:</label>
                <textarea required value={specs} onChange={(e) => setSpecs(e.target.value)} rows="4" />
              </div>
              
              <button type="submit" className="SubmitButton">Submit Form</button>
            </form>
        </div>
    </div>
  );
};

export default BookNow;
