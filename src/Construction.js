import React from "react";
import './App.css';
import myImage from './assets/graySpiralHouse.jpeg';
import myImage1 from './assets/layeredCityHouse.jpeg';
import myImage2 from './assets/triangleHouse.jpeg';




const Home = () => {
  return (
    <div className="Construction graphBackground">
        <div className="Construction1 graphBackground">
            <h2>Reliable Construction</h2>
            <div className="Container">
              <img src={myImage} className="slideLeft"></img>
              <p className="slideRight">Project Yanko - San Diego</p>
            </div>
            <div className="Container">
              <p className="slideLeft">Project Sanya - Beijing</p>
              <img src={myImage1} className="slideRight"></img>
            </div>
            <div className="Container">
              <img src={myImage2} className="slideLeft"></img>
              <p className="slideRight">Project Rock - Chennai</p>
            </div>
        </div>
    </div>
  );
};

export default Home;