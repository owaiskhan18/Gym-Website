



import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="text-white text-xl font-semibold flex justify-around items-center p-2">
      {/* Logo */}
      <div>
        <img src="/gym-logo.png" alt="gym logo" />
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-16">
        <Link to={"/gym"}>
          <li>Gyms</li>
        </Link>
        <Link to={"/classes"}>
          <li>Classes</li>
        </Link>
        <Link to={"/training"}>
          <li>Training</li>
        </Link>
        <Link to={"/about"}>
          <li>About</li>
        </Link>
        <Link to={"/contact"}>
          <li>Contact</li>
        </Link>
      </ul>

      {/* Mobile Hamburger (sirf hamburger dikhana hai yahan) */}
      <button
        className="md:hidden"
        onClick={() => setIsOpen(true)}
      >
        <Menu size={28} />
      </button>

      {/* Drawer (mobile) */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-black text-white transform transition-transform duration-300 z-50 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer Header with Close Button */}
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <img src="/gym-logo.png" alt="gym logo" className="w-20" />
          <button onClick={() => setIsOpen(false)}>
            <X size={28} />
          </button>
        </div>

        {/* Drawer Menu */}
        <ul className="flex flex-col gap-6 p-6">
          <Link to="/gym" onClick={() => setIsOpen(false)}>
            <li>Gyms</li>
          </Link>
          <Link to="/classes" onClick={() => setIsOpen(false)}>
            <li>Classes</li>
          </Link>
          <Link to="/training" onClick={() => setIsOpen(false)}>
            <li>Training</li>
          </Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>
            <li>About</li>
          </Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>
            <li>Contact</li>
          </Link>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
