import React from "react";
import myImage from './assets/houseOnHill.webp';
import './App.css';



const Home = () => {
  return (
    <div className="Home graphBackground">
        <div className="Home1 graphBackground">
            <h2>A New Home for Your Family</h2>
            <img src={myImage}></img>
            <p>
                We provide <u>reliable</u> services including construction, electrical repairs,
                plumbing, and house remodeling.
            </p>
        </div>
    </div>
  );
};

export default Home;