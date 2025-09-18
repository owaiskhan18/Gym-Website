import React from "react";
import { Link } from "react-router-dom";
import { IoLogoInstagram } from "react-icons/io";
import { BsTwitterX } from "react-icons/bs";
import { FaFacebookMessenger } from "react-icons/fa6";
import { FaTelegram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        {/* Logo & About */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-500">FitLife Gym</h2>
          <p className="mt-4 text-gray-400">
            Build strength, stay healthy, and transform your body with our
            professional trainers and modern facilities.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
             <li>
              <Link to="/" className="hover:text-yellow-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-yellow-400 transition">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/gym" className="hover:text-yellow-400 transition">
                Our Gyms
              </Link>
            </li>
            <li>
              <Link to="/classes" className="hover:text-yellow-400 transition">
                Classes
              </Link>
            </li>
            <li>
              <Link to="/training" className="hover:text-yellow-400 transition">
                Training
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-yellow-400 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Our Services</h3>
          <ul className="space-y-2">
            <li>Personal Training</li>
            <li>Group Classes</li>
            <li>Strength Training</li>
            <li>Cardio Programs</li>
            <li>Nutrition Guidance</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Stay Connected</h3>
          <p className="text-gray-400 mb-4">
            Subscribe to our newsletter for fitness tips & updates.
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 rounded-l-lg focus:outline-none"
            />
            <button
              type="submit"
              className="bg-yellow-500 px-4 py-2 rounded-r-lg text-white font-semibold hover:bg-yellow-600 transition"
            >
              Subscribe
            </button>
          </form>
          {/* Social Links */}
          <div className="flex space-x-4 mt-6">
            <Link to="/" className="hover:text-yellow-400 transition text-xl">
              <IoLogoInstagram />
            </Link>
            <Link to="/" className="hover:text-yellow-400 transition text-xl">
              <BsTwitterX />
            </Link>
            <Link to="/" className="hover:text-yellow-400 transition text-xl">
              <FaFacebookMessenger />
            </Link>
            <Link to="/" className="hover:text-yellow-400 transition text-xl">
              <FaTelegram />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center border-t border-gray-700 mt-10 pt-6 text-gray-500">
        © {new Date().getFullYear()} FitLife Gym. All rights reserved.
      </div>
    </footer>
  );
}
