import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/hero";
import About from "./components/About";
import Feature from "./components/Feature";
import Image from "./components/Image";
import Package from "./components/Package";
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
    </>
  );
}

export default App;
