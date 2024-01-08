import React from "react";
import { banner} from "../assets";
import { play } from "../assets";
const Hero = () => {
  return (
    <div className="hero">
      <div className=" hero-contanier-1">
        <h1>
          Uncover the Beauty of <br /> Automated AI Image Generation
        </h1>
        <p>AI content generation website is a platform that utilizes <br />
artificial intelligence technologies, such as natural</p>
<div className="btn-sec">
<div className="btn3"><button>Get Early Access</button></div>
<div className="play"><img src={play} alt="" /> <h4>How It Works</h4></div>
</div>
      </div>
      <div className="hero-container-2">
        <img src={banner} alt="" />
      </div>
      <div className="cards">
        <div className="card-1">
          <h2>70K+</h2>
          <p>Daily Website Visitor</p>
        </div>
        <div className="card-1">
          <h2>45K+</h2>
          <p>Registered Users</p>
        </div>
        <div className="card-1">
          <h2>369+</h2>
          <p>5 Star Ratings</p>
        </div>
        <div className="card-1">
          <h2>20K+</h2>
          <p>Premium Members</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
