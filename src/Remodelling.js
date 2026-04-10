import React from "react";
import './App.css';
import myImage from './assets/remodelingCoverPhoto.jpeg';

const Remodelling = () => {
  return (
    <div className="Remodelling graphBackground">
        <div className="Remodelling1 graphBackground">
            <h2>Home Remodelling Services</h2>
            <img src={myImage} className="slideLeft"></img>
            <p>We specialize in transforming your living spaces into modern, functional, and aesthetically pleasing environments. Our remodelling services are tailored to meet your needs and preferences.</p>
            <h3>Services Offered</h3>
            <ul>
            <li>Kitchen Remodelling</li>
            <li>Bathroom Renovation</li>
            <li>Interior Redesign</li>
            <li>Flooring and Tiling</li>
            <li>Wall and Ceiling Improvements</li>
            </ul>
            <h3>Why Choose Us?</h3>
            <p>We focus on quality craftsmanship, innovative designs, and timely project completion to give your home a fresh and upgraded look.</p>
        </div>
    </div>
  );
};

export default Remodelling;