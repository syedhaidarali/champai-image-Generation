import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/hero";
import About from "./components/About";
import Feature from "./components/Feature";
import Image from "./components/Image";
import Package from "./components/Package";
import Comment from "./components/Comment";
import Blog from "./components/Blog";
import Footer from "./components/Footer";
function App() {
  return (
    <>
      <div>
        <Header />
      </div>
      <div>
        <Hero />
      </div>
        <About />
     
     <Feature/>
     <Image/>
    <Package/>
    <Comment/>
    <Blog/>
    <Footer/>
    </>
  );
}

export default App;
