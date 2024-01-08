import React from "react";
import { work1 } from "../assets";
import { work2 } from "../assets";
import { work3 } from "../assets";
import { work4 } from "../assets";
import { work5 } from "../assets";
import { work6 } from "../assets";
import { vector1 } from "../assets";
import { vector2 } from "../assets";
const Feature = () => {
  return (
    <div className="feature-sec">
      {/* <div> <img src={vector1} alt="" />
 <img src={vector2} alt="" /></div> */}
      <h1 className="feature_heading">How AI Image Generation Work?</h1>
      <div className="feature-cards">
        <div className="feature-card1">
          <h3>AI Image Generate</h3>
          <div className="cardp1">
            Splash art, a wolf head, front view, middle view, t-shirt design,
            t-shirt, blue background, piercing eyes, epic Instagram, front view,
            middle view, t- shirt design, piercing eyes, epic Instagram, front
            view, middle view, t-shirt design, t-shirt
          </div>
          <div className="cardp2">
            Add Negative Prompt: eyes, many eyes, two heads, people, man, women,
            boy, girl, lady, peoples, male, female, many eyes, two heads,
            people, man, eyes, many eyes, boy
          </div>
        </div>
        <div className="feature-card2">
          <h3 style={{ textAlign: "center", marginTop:"12px",fontSize:"24px"}}>Choose Image Style</h3>
          <div className="im1">
            <div>
              <img src={work1} alt="" />
              <p>Dream Shaper v6</p>
            </div>
            <div className="im2">
              <img src={work2} alt="" />
              <p>Dream Shaper v6</p>
            </div>
          </div>

          <div className="im3">
            <div>
              <img src={work3} alt="" />
              <p>Dream Shaper v6</p>
            </div>
            <div className="im4">
              <img src={work4} alt="" />
              <p>Dream Shaper v6</p>
            </div>
          </div>
        </div>
        <div className="feature-card3">
          <h3>Get AI Magic Result</h3>
          <div className="card_images">
            <div className="feature-im">
              <img src={work5} alt="" />
            </div>
            <div className="feature-im">
              <img src={work6} alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feature;
