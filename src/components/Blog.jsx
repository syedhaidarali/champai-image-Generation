import React from "react";
import { blog1, blog2, blog3 } from "../assets";

const Blog = () => {
  return (
    <div className="blog-sec">
      <div className="blog">
        <div className="head">
          <h1>Read Our Blog Posts</h1>
          <button>
            <a href="#"></a>Read All Post
          </button>
        </div>
        <div className="blog-flex">
          <div className="blog-card1">
            <img src={blog1} alt="" />
            <h1>
              How To Become a Truly Successful Freelancer Step By Step Guide…
            </h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque
              reprehenderit possimus,…
            </p>
            <a href="">READ MORE</a>
          </div>
          <div className="blog-card2">
            <img src={blog2} alt="" />
            <h1>Know The Best Idea About Your Dream Business To Grow in a…</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque
              reprehenderit possimus,…
            </p>
            <a href="">READ MORE</a>
          </div>
          <div className="blog-card3">
            <img src={blog3} alt="" />
            <h1>Take Your Next Business Level Through Our Own Freelancer…</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque
              reprehenderit possimus,…
            </p>
            <a href="">READ MORE</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
