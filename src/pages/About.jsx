import React from "react";

export default function About() {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center">
        <img
          src="/bg-pic.png"
          alt="Gym Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="relative z-10 text-center max-w-2xl px-4">
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">
            About <span className="text-yellow-400">Our Gym</span>
          </h1>
          <p className="mt-4 text-lg text-gray-200">
            Where strength meets community, and fitness becomes a lifestyle.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-6 lg:px-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              What started as a small fitness studio has now grown into a
              complete training hub for athletes, professionals, and everyday
              people who want to stay healthy. We set out to create more than
              just a gym — we built a supportive community. Over the years,
              we’ve watched beginners become fitness enthusiasts, and
              enthusiasts transform into inspirations for others.
            </p>
          </div>
          <img
            src="/bg-pic.png"
            alt="Our Story"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 bg-white px-6 lg:px-20">
        <h2 className="text-3xl font-bold text-center mb-10">What We Offer</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              title: "State-of-the-Art Equipment",
              img: "/bg-pic.png",
              desc: "Top-quality machines, free weights, and cardio gear designed to maximize your training."
            },
            {
              title: "Expert Trainers",
              img: "/bg-pic.png",
              desc: "Certified trainers ready to guide, motivate, and design personalized programs."
            },
            {
              title: "Group Fitness Classes",
              img: "/bg-pic.png",
              desc: "HIIT, yoga, strength circuits, and more – something for everyone."
            },
            {
              title: "Nutrition & Lifestyle Guidance",
              img: "/bg-pic.png",
              desc: "Because fitness goes beyond the gym, we support you with nutrition tips and healthy living."
            },
            {
              title: "Inclusive Environment",
              img: "/bg-pic.png",
              desc: "A welcoming, judgment-free atmosphere for all fitness levels."
            },
            {
              title: "Community & Support",
              img: "/bg-pic.png",
              desc: "Train alongside motivated individuals who push you to become your best self."
            }
          ].map((offer, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <img
                src={offer.img}
                alt={offer.title}
                className="rounded-xl mb-4 h-48 w-full object-cover"
              />
              <h3 className="text-xl font-semibold mb-2">{offer.title}</h3>
              <p className="text-gray-600">{offer.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 px-6 lg:px-20 bg-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Our Philosophy</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            We don’t believe in shortcuts or quick fixes. Real progress takes
            effort, patience, and consistency — but it doesn’t have to be
            boring. At <span className="font-semibold">[World Gym]</span>,
            we make training enjoyable, challenging, and rewarding.
          </p>
          <p className="mt-6 text-xl font-semibold text-yellow-600">
            Move Better. Feel Better. Live Better.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 lg:px-20 bg-yellow-500 text-center text-white">
        <h2 className="text-4xl font-bold mb-6">Join the Movement</h2>
        <p className="max-w-2xl mx-auto text-lg mb-8">
          Whether you’re stepping into a gym for the first time or you’re a
          seasoned athlete, this is the place where your journey begins and
          continues. Together, let’s set goals, crush them, and celebrate every
          milestone along the way.
        </p>
        <button className="bg-white text-yellow-600 font-semibold py-3 px-8 rounded-full shadow hover:bg-gray-100 transition">
          Get Started Today
        </button>
      </section>
    </div>
  );
}
