import React from "react";

export default function Gyms() {
  const gyms = [
    {
      name: "Downtown Fitness Hub",
      img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f",
      address: "123 Main Street, Downtown City",
      phone: "+1 (234) 567-890",
      features: ["24/7 Access", "Strength Training", "Cardio Zone", "Sauna"],
    },
    {
      name: "East Side Power Gym",
      img: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba",
      address: "45 East Street, City Center",
      phone: "+1 (234) 222-4455",
      features: ["CrossFit Area", "Personal Trainers", "Functional Training", "Locker Rooms"],
    },
    {
      name: "West End Performance",
      img: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74",
      address: "89 West Avenue, Uptown",
      phone: "+1 (234) 678-1111",
      features: ["Yoga Studio", "Spin Classes", "Nutrition Bar", "Recovery Zone"],
    },
    {
      name: "North Strength Academy",
      img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1",
      address: "12 North Road, Business District",
      phone: "+1 (234) 333-5566",
      features: ["Olympic Lifting", "HIIT Training", "Boxing Zone", "Showers"],
    },
    {
      name: "South Elite Fitness",
      img: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77",
      address: "77 South Park, Green Valley",
      phone: "+1 (234) 444-7788",
      features: ["Pilates Studio", "Swimming Pool", "Recovery Lounge", "Cafe"],
    },
    {
      name: "Central Iron House",
      img: "/card4.jpg",
      address: "200 Central Square, Metro City",
      phone: "+1 (234) 999-1122",
      features: ["Bodybuilding Zone", "Powerlifting Racks", "Supplements Store", "Steam Room"],
    },
  ];

  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <img
          src="/gym.jpg"
          alt="Gyms Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="relative z-10 text-center max-w-2xl px-4">
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">
            Our <span className="text-yellow-400">Gyms</span>
          </h1>
          <p className="mt-4 text-lg text-gray-200">
            Find a location near you and start your fitness journey today.
          </p>
        </div>
      </section>

      {/* Gym Locations */}
      <section className="py-16 px-6 lg:px-20">
        <h2 className="text-3xl font-bold text-center mb-10">
          Explore Our Branches
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {gyms.map((gym, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <img
                src={gym.img}
                alt={gym.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2">{gym.name}</h3>
                <p className="text-gray-600 mb-2">{gym.address}</p>
                <p className="text-gray-800 font-medium mb-4">
                  📞 {gym.phone}
                </p>
                <ul className="text-gray-600 text-sm space-y-1">
                  {gym.features.map((feature, idx) => (
                    <li key={idx}> {feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 lg:px-20 bg-yellow-500 text-center text-white">
        <h2 className="text-4xl font-bold mb-6">Start Training Today</h2>
        <p className="max-w-2xl mx-auto text-lg mb-8">
          No matter where you are, our gyms provide the equipment, trainers, and
          community you need to achieve your goals.
        </p>
        <button className="bg-white text-yellow-600 font-semibold py-3 px-8 rounded-full shadow hover:bg-gray-100 transition">
          Find Membership Plans
        </button>
      </section>
    </div>
  );
}
