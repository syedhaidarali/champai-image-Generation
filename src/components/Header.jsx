import React from "react";
import { Logo } from "../assets";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <img src={Logo} alt="" />
      </div>
      <div className="pages">
      <ul >
        <a href="home"><li>Home</li></a>
        <a href="About"><li>About</li></a>
        <a href="Use Case"><li>Use Case</li></a>
        <a href="Pricing"><li>Pricing</li></a>
        <a href="Pages "><li>Pages </li></a>
        <a href="Blog"><li>Blog</li></a>
        <a href="Contact"><li>Contact</li></a>
      </ul>
      </div>
      <div className="btn">
        <button className="btn1">Login </button>
      </div>
    </header>
  );
};

export default Header;
