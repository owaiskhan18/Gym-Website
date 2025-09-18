import React from "react";
import "./Home.css";
import Welcome from "./Welcome";
import Suggest from "./Suggest";
import Cards from "./Cards";
import Navbar from "./Navbar";

const Home = () => {
  return (
    <>
      <div className="back">
        <Navbar />
        {/* Hero Section */}
        <div className="text-white w-[90%] sm:w-[70%] md:w-[60%] lg:w-[50%] mt-32 sm:mt-40 md:mt-60 lg:mt-80 min-h-[200px] flex justify-center items-center text-center mx-auto px-4">
          <h1 className="heading text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold font-sans leading-tight">
            BUILDING THE <br />
            <span className="p-2 sm:p-4 md:p-6 inline-block">
              NEXT GENERATION
            </span>
            <br />
            <span>OF LEGENDS</span>
          </h1>
        </div>
      </div>

      {/* Sections */}
      <Welcome />
      <Suggest />
      <Cards />
    </>
  );
};

export default Home;
