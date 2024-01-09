import React from "react";
import { coment1 } from "../assets";

const Comment = () => {
  return (
    <div className="comment-sec">
      <h1>
        What Our Customers Think <br />
        About Our Platform
      </h1>
      <p>
        AI content generation website is a platform that utilizes <br />
        artificial intelligence technologies, such as natural
      </p>
      <div className="coment-cards">
        <img src={coment1} alt="" />
      </div>
    </div>
  );
};

export default Comment;
