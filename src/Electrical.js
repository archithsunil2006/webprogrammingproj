import React from "react";
import './App.css';
import myImage from './assets/electricalCoverPhoto.jpeg';




const Home = () => {
  return (
    <div className="Electrical graphBackground">
        <div className="Electrical1 graphBackground">
            <h2>Electrical Services</h2>
            <img src={myImage} className="slideLeft"></img>
            <p>We offer reliable electrical solutions for homes and businesses. Our skilled electricians ensure safe and efficient installations and repairs.</p>
            <h3>What We Do</h3>
            <ul>
            <li>Wiring and Rewiring</li>
            <li>Electrical Repairs</li>
            <li>Installation of Lights and Fans</li>
            <li>Switchboard and Panel Upgrades</li>
            <li>Safety Inspections</li>
            </ul>
            <h3>Why Choose Us?</h3>
            <p>
            Our team follows strict safety standards and delivers high-quality service with attention to detail and timely completion.
            </p>
        </div>
    </div>
  );
};

export default Home;