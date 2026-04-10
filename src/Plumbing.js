import React from "react";
import './App.css';
import myImage from './assets/plumbingCoverImage.jpeg';

const Plumbing = () => {
  return (
    <div className="Plumbing graphBackground">
        <div className="Plumbing1 graphBackground">
            <h2>Plumbing Services</h2>
            <img src={myImage} className="slideLeft"></img>
            <p>We provide professional plumbing services for residential and commercial needs. Our team ensures efficient solutions for all types of plumbing issues.</p>
            <h3>Services Offered</h3>
            <ul>
            <li>Leak Detection and Repair</li>
            <li>Pipe Installation and Replacement</li>
            <li>Drain Cleaning</li>
            <li>Bathroom and Kitchen Plumbing</li>
            <li>Water Heater Installation and Repair</li>
            </ul>
            <h3>Why Choose Us?</h3>
            <p>We deliver reliable, quick, and cost-effective plumbing services with a focus on quality workmanship and customer satisfaction.</p>
        </div>
    </div>
  );
};

export default Plumbing;