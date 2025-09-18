import React from "react";

export default function Classes() {
  const classes = [
    {
      name: "Strength Training",
      img: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77",
      trainer: "John Carter",
      schedule: "Mon, Wed, Fri - 7:00 AM",
      desc: "Build muscle, increase strength, and improve endurance with our guided strength training sessions."
    },
    {
      name: "HIIT (High Intensity)",
      img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f",
      trainer: "Emma Stone",
      schedule: "Tue, Thu - 6:00 PM",
      desc: "A fast-paced workout that burns calories, boosts stamina, and enhances cardiovascular health."
    },
    {
      name: "Yoga & Flexibility",
      img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
      trainer: "Sophia Lee",
      schedule: "Daily - 8:00 AM",
      desc: "Relax your mind and body while improving flexibility, posture, and mental focus."
    },
    {
      name: "Spinning / Cycling",
      img: "/card4.jpg",
      trainer: "Mark Johnson",
      schedule: "Mon, Wed, Sat - 5:00 PM",
      desc: "High-energy indoor cycling classes designed to improve endurance and burn fat."
    },
    {
      name: "Boxing & MMA",
      img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1",
      trainer: "Alex Kim",
      schedule: "Tue, Thu, Sat - 7:30 PM",
      desc: "Learn boxing techniques, boost your strength, and sharpen your reflexes in this power-packed class."
    },
    {
      name: "Pilates & Core",
      img: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74",
      trainer: "Rachel Adams",
      schedule: "Fri, Sun - 9:00 AM",
      desc: "Strengthen your core muscles, improve flexibility, and enhance body balance with Pilates."
    }
  ];

  return (
    <>
    <div className="bg-gray-50 text-gray-800">
    
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <img
          src="/bg-pic.png"
          alt="Classes Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="relative z-10 text-center max-w-2xl px-4">
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">
            Our <span className="text-yellow-400">Classes</span>
          </h1>
          <p className="mt-4 text-lg text-gray-200">
            Join a wide range of classes designed for every fitness goal.
          </p>
        </div>
      </section>

      {/* Classes Grid */}
      <section className="py-16 px-6 lg:px-20">
        <h2 className="text-3xl font-bold text-center mb-10">
          Explore Our Classes
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {classes.map((cls, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <img
                src={cls.img}
                alt={cls.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2">{cls.name}</h3>
                <p className="text-gray-600 mb-4">{cls.desc}</p>
                <p className="text-gray-800 font-medium">👨‍🏫 {cls.trainer}</p>
                <p className="text-yellow-600 font-semibold">📅 {cls.schedule}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 lg:px-20 bg-yellow-500 text-center text-white">
        <h2 className="text-4xl font-bold mb-6">Book Your Class Today</h2>
        <p className="max-w-2xl mx-auto text-lg mb-8">
          From yoga to HIIT, we have something for everyone. Reserve your spot
          and take the first step towards your fitness journey.
        </p>
        <button className="bg-white text-yellow-600 font-semibold py-3 px-8 rounded-full shadow hover:bg-gray-100 transition">
          View Class Schedule
        </button>
      </section>
    </div>
    </>
  );
}
