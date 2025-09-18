import React from "react";

const Cards = () => {
  return (
    <div className="w-full">
      {/* Cards Section */}
      <div className="w-full flex flex-col lg:flex-row justify-center items-center px-6 sm:px-8 gap-6 lg:gap-8">
        {/* Left - Big Card */}
        <div className="relative group rounded-2xl shadow-xl overflow-hidden h-72 sm:h-96 lg:h-[85vh] w-full lg:w-[60vh] transition-transform duration-500 hover:scale-105 hover:shadow-2xl">
          <img
            src="/card1.png"
            alt="Big Card"
            className="h-full w-full object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end">
            <div className="p-4 text-white">
              <h2 className="text-lg font-semibold">Full Body Workout</h2>
              <p className="text-sm mt-1">
                Build strength, improve stamina, and stay fit with guided
                training sessions.
              </p>
            </div>
          </div>
        </div>

        {/* Right - 2 stacked cards */}
        <div className="flex flex-col sm:flex-row lg:flex-col justify-between w-full lg:w-auto gap-6">
          {/* Card 2 */}
          <div className="relative group rounded-2xl shadow-xl overflow-hidden h-52 sm:h-64 lg:h-[40vh] w-full sm:w-1/2 lg:w-[55vh] transition-transform duration-500 hover:scale-105 hover:shadow-2xl">
            <img
              src="/card2.jpg"
              alt="Card 2"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end">
              <div className="p-3 text-white">
                <h2 className="text-base font-semibold">Cardio Training</h2>
                <p className="text-sm mt-1">
                  Boost your heart health and burn calories with effective
                  cardio workouts.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative group rounded-2xl shadow-xl overflow-hidden h-52 sm:h-64 lg:h-[40vh] w-full sm:w-1/2 lg:w-[55vh] transition-transform duration-500 hover:scale-105 hover:shadow-2xl">
            <img
              src="/card3.jpg"
              alt="Card 3"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end">
              <div className="p-3 text-white">
                <h2 className="text-base font-semibold">Strength Training</h2>
                <p className="text-sm mt-1">
                  Gain muscle power and endurance with weight and resistance
                  exercises.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Arrow + Heading Section */}
      <div className="min-h-[20vh] flex justify-center items-center flex-col mt-12 sm:mt-16">
        <div className="flex justify-center md:justify-between items-center w-full px-4 sm:px-8">
          {/* Left Arrow */}
          <svg
            width="20%"
            height="40%"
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
          <div className="flex justify-center items-center text-center px-2 sm:px-4 w-full">
            <h1 className="text-2xl sm:text-4xl lg:text-6xl font-bold text-black leading-snug">
              Stronger Body, Stronger <br />
              <span className="text-red-600">Life – Join Now</span>
            </h1>
          </div>

          {/* Right Arrow */}
          <svg
            width="20%"
            height="40%"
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
      </div>
    </div>
  );
};

export default Cards;
