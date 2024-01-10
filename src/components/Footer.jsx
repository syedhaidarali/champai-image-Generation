import React from "react";
import {
  Logo,
  footerlink1,
  footerlink2,
  foteer,
  lik1,
  lik2,
  lik3,
  lik4,
} from "../assets";

const Footer = () => {
  return (
    <div className="footer-sec">
      <div className="icon1">
        <img src={foteer} alt="" />
      </div>
      <div className="footer-div">
        <div className="champai">
          <img src={Logo} alt="" />
          <p>
            Sed ut perspiciatis unde omnis istecioeio natusioe error sit
            voluptatem accusa ntium abboasr doloremque lauda.
          </p>
          <div className="btn-grp">
            <button>
              <a href="">
                <img src={footerlink1} alt="" />
              </a>
            </button>
            <button>
              <a href="">
                <img src={footerlink2} alt="" />
              </a>
            </button>
          </div>
        </div>
        <div className="Useful-Links">
          <h3>Useful Links</h3>
          <ul>
            <li>
              <a href="">Registration</a>
            </li>
            <li>
              <a href="">Download App </a>
            </li>
            <li>
              <a href="">Use Case</a>
            </li>
            <li>
              <a href="">Our Mission</a>
            </li>
            <li>
              <a href="">Privacy Policy</a>
            </li>
          </ul>
        </div>
        <div className="Features">
          <h3>Features</h3>
          <ul>
            <li>
              <a href="">Paid Features</a>
            </li>
            <li>
              <a href="">Hiring Process </a>
            </li>
            <li>
              <a href="">How It Work</a>
            </li>
            <li>
              <a href="">Freelancer</a>
            </li>
            <li>
              <a href="">Invoice</a>
            </li>
          </ul>
        </div>
        <div className="Subscribe">
          <h3>Subscribe Us</h3>
          <p>
            Subscribe to Our Newsletter and Stay Updated. Select colors paths on
            screen analyzes.
          </p>
          <button>
            {/* <input type="email"  /> */}
            <label for="email">Enter your email:</label>
            <input type="email" id="email" name="email"></input>
            
          </button>
        </div>
      </div>
      <div className="footer-div2">
        <div className="footerdev">
          <div className="foteerlik">
            <a href="">
              <img src={lik1} alt="" />
            </a>
            <a href="">
              <img src={lik2} alt="" />
            </a>
            <a href="">
              <img src={lik3} alt="" />
            </a>
            <a href="">
              <img src={lik4} alt="" />
            </a>
          </div>
          <div className="footer-copyright">
            <p>
              Copyright2024 <span>champai</span>. All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
