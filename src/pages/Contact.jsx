import React from "react";
import Navbar from "../components/Navbar";

export default function Contact() {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* <Navbar/> */}
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1579758629938-03607ccdbaba"
          alt="Contact Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="relative z-10 text-center max-w-2xl px-4">
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">
            Get in <span className="text-yellow-400">Touch</span>
          </h1>
          <p className="mt-4 text-lg text-gray-200">
            Have questions? We’d love to hear from you!
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-16 px-6 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
            <p className="text-gray-600 mb-4">
              Reach out to us for membership details, training programs, or any
              other queries. Our team is here to help you.
            </p>
            <div className="space-y-4">
              <p className="text-lg">
                📍 <span className="font-semibold">Main Branch:</span> 123 Main
                Street, Downtown City
              </p>
              <p className="text-lg">
                📞 <span className="font-semibold">Phone:</span> +1 (234) 567-890
              </p>
              <p className="text-lg">
                ✉️ <span className="font-semibold">Email:</span>{" "}
                contact@yourgym.com
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow">
            <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Write your message here..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-yellow-500 text-white font-semibold py-3 px-6 rounded-lg shadow hover:bg-yellow-600 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="px-6 lg:px-20 pb-16">
        <h2 className="text-3xl font-bold text-center mb-6">
          Find Us on the Map
        </h2>
        <div className="w-full h-80 rounded-2xl overflow-hidden shadow-lg">
          <iframe
            title="Gym Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.95373631531593!3d-37.816279742014566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ5JzAwLjYiUyAxNDTCsDU3JzE0LjAiRQ!5e0!3m2!1sen!2sus!4v1615972269654!5m2!1sen!2sus"
            width="100%"
            height="100%"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </div>
  );
}
