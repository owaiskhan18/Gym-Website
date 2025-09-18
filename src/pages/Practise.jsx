import React from "react";

export default function Training() {
  const trainings = [
    {
      name: "Personal Training",
      img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1",
      desc: "One-on-one coaching with certified trainers who design personalized workout plans just for you."
    },
    {
      name: "Group Training",
      img: "/card4.jpg",
      desc: "Train together, stay motivated, and push your limits with high-energy group sessions."
    },
    {
      name: "Online Coaching",
      img: "/card2.jpg",
      desc: "Get virtual workout plans, video guidance, and remote trainer support anywhere, anytime."
    },
    {
      name: "Sports Performance",
      img: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74",
      desc: "Boost agility, endurance, and strength with specialized training for athletes and competitors."
    },
    {
      name: "Weight Loss Programs",
      img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f",
      desc: "Structured workout and nutrition programs designed to help you shed fat and get lean."
    },
    {
      name: "Strength & Conditioning",
      img: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba",
      desc: "Enhance your performance with progressive weight training and conditioning routines."
    }
  ];

  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <img
          src="/training.webp"
          alt="Training Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="relative z-10 text-center max-w-2xl px-4">
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">
            Personalized <span className="text-yellow-400">Training</span>
          </h1>
          <p className="mt-4 text-lg text-gray-200">
            Tailored programs that fit your lifestyle, fitness goals, and schedule.
          </p>
        </div>
      </section>

      {/* Training Programs */}
      <section className="py-16 px-6 lg:px-20">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Training Programs
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {trainings.map((training, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <img
                src={training.img}
                alt={training.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2">{training.name}</h3>
                <p className="text-gray-600">{training.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 lg:px-20 bg-yellow-500 text-center text-white">
        <h2 className="text-4xl font-bold mb-6">Start Your Training Today</h2>
        <p className="max-w-2xl mx-auto text-lg mb-8">
          Whether you want to lose weight, gain muscle, or improve athletic
          performance, our training programs are built for you.
        </p>
        <button className="bg-white text-yellow-600 font-semibold py-3 px-8 rounded-full shadow hover:bg-gray-100 transition">
          Get Your Training Plan
        </button>
      </section>
    </div>
  );
}
