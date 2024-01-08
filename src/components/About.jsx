import React from "react";
import { about2 } from "../assets";
const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <div className="about-p">
        <h1>
          Enhance Your Creativity <br />
          Through AI Image Tools
        </h1>
        <p>
          Not only does the AI content production service deliver speedy
          results, but the <br />
          quality of the generated content is also high.
        </p>
        </div>
        <div className="about-cont1">

         <div className="img-gen1">
         <div className="about-card1"></div>
          <div className="cont1">           
           <h2>Super Fast Image Generate</h2>
            <p>We provide fastest ai image render</p></div>
         </div>
          <div className="img-gen2">
            <div className="about-card2"></div>
          <div className="cont1">           
           <h2>High Quality AI Images</h2>
            <p>We provide fastest ai image render</p></div>
            </div>
         <div className="img-gen3">
         <div className="about-card3"></div>
          <div className="cont1">           
           <h2>AI Image to Image Generate</h2>
            <p>We provide fastest ai image render</p></div>
         </div>
        
        </div>

      </div>

      <div className="about-img">
        <img src={about2} alt="" />
      </div>
    </div>
    
  );
};

export default About;
