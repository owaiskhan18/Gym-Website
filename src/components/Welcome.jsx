

import React from "react";
import "./Welcome.css";
import { TiTick } from "react-icons/ti";

const Welcome = () => {
  return (
    <div className="flex justify-center items-center flex-col bg-slate-100 px-2 sm:px-4">
      <div className="min-h-[60vh] sm:min-h-[70vh] flex justify-center items-center flex-col">
        {/* Heading Row */}
        <div className="flex flex-col md:flex-row justify-between items-center w-full gap-4 md:gap-0">
          {/* Left Arrow */}
          <svg
            width="80"
            height="40"
            viewBox="1770 0 900 115"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="ic-arrw-left hidden md:block"
          >
            <path
              d="M0 6.10352e-05L2415.93 0L2469.88 58.0531L2415.93 116.106L0 116.106V58.0532V6.10352e-05Z"
              fill="#C41230"
            ></path>
            <path
              d="M2544.74 0H2600.34L2657.6 58.0531L2600.34 116.106H2544.74L2600.34 58.0531L2544.74 0Z"
              fill="#C41230"
            ></path>
            <path
              d="M2450.88 0H2506.48L2563.74 58.0531L2506.48 116.106H2450.88L2506.48 58.0531L2450.88 0Z"
              fill="#C41230"
            ></path>
          </svg>

          {/* Heading */}
          <div className="flex justify-center items-center text-center px-2 sm:px-4">
            <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-6xl font-bold leading-snug">
              Stronger Body, Stronger <br /> 
              <span className="text-red-600">Life – Join Now</span>
            </h1>
          </div>

          {/* Right Arrow */}
          <svg
            width="80"
            height="40"
            viewBox="1770 0 900 115"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="ic-arrw-right rotate-180 hidden md:block"
          >
            <path
              d="M0 6.10352e-05L2415.93 0L2469.88 58.0531L2415.93 116.106L0 116.106V58.0532V6.10352e-05Z"
              fill="#C41230"
            ></path>
            <path
              d="M2544.74 0H2600.34L2657.6 58.0531L2600.34 116.106H2544.74L2600.34 58.0531L2544.74 0Z"
              fill="#C41230"
            ></path>
            <path
              d="M2450.88 0H2506.48L2563.74 58.0531L2506.48 116.106H2450.88L2506.48 58.0531L2450.88 0Z"
              fill="#C41230"
            ></path>
          </svg>
        </div>

        {/* Tick Circle */}
        <div className="mt-8 sm:mt-10">
          <div className="h-28 w-28 sm:h-40 sm:w-40 md:h-56 md:w-56 lg:h-72 lg:w-72 bg-green-500 rounded-full flex justify-center items-center">
            <div className="flex justify-center items-center text-white text-4xl sm:text-6xl md:text-7xl lg:text-9xl">
              <TiTick />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
