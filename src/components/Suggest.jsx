
import React from "react";
import "./Suggest.css";

const Suggest = () => {
  return (
    <div className="flex items-center flex-col px-4 sm:px-6 lg:px-12">
      <div className="min-h-[70vh] flex items-center flex-col w-full">
        {/* Heading */}
        <div className="mt-16 sm:mt-24 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold">
            Why You Should Join a Gym
          </h1>
        </div>

        {/* Circles + Paragraphs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 sm:gap-16 lg:gap-32 mt-16 sm:mt-24 w-full justify-items-center">
          {/* Environment */}
          <div className="flex flex-col items-center max-w-xs sm:max-w-sm relative">
            <img
              src="/env1.png"
              alt="Environment"
              className="h-40 w-40 sm:h-52 sm:w-52 md:h-64 md:w-64 rounded-full"
            />
            <span className="absolute text-white text-lg sm:text-xl font-light top-1/3">
              Environment
            </span>
            <p className="mt-6 text-center text-sm sm:text-base font-light px-2">
              Our gyms provide a motivating and supportive environment where you
              can push yourself and grow stronger every day.
            </p>
          </div>

          {/* Results */}
          <div className="flex flex-col items-center max-w-xs sm:max-w-sm relative">
            <img
              src="/env2.jpeg"
              alt="Results"
              className="h-40 w-40 sm:h-52 sm:w-52 md:h-64 md:w-64 rounded-full"
            />
            <span className="absolute text-white text-lg sm:text-xl font-light top-1/3">
              Results
            </span>
            <p className="mt-6 text-center text-sm sm:text-base font-light px-2">
              With proven training programs and expert guidance, you’ll achieve
              real results that keep you motivated.
            </p>
          </div>

          {/* Legacy */}
          <div className="flex flex-col items-center max-w-xs sm:max-w-sm relative">
            <img
              src="/legacy.jpeg"
              alt="Legacy"
              className="h-40 w-40 sm:h-52 sm:w-52 md:h-64 md:w-64 rounded-full"
            />
            <span className="absolute text-white text-lg sm:text-xl font-light top-1/3">
              Legacy
            </span>
            <p className="mt-6 text-center text-sm sm:text-base font-light px-2">
              Since 1976, legends have trained here. Now it’s your turn to be
              part of a legacy that inspires generations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Suggest;
