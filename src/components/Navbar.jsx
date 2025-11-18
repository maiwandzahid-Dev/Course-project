import React, { useState } from "react";
import { navbarr } from "../assets";
import "./nav.css"
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="nav text-white px-4 md:px-10 py-4 md:py-6 shadow-md">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <img src={navbarr} alt="Logo" className="h-10 md:h-12" />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 items-center text-lg font-medium">
          <li className="hover:text-sky-500 cursor-pointer">Home</li>
          <li className="hover:text-sky-500 cursor-pointer">Course</li>
          <li className="hover:text-sky-500 cursor-pointer">Testimony</li>
          <li className="hover:text-sky-500 cursor-pointer">Contact</li>
          <button className="bg-sky-600 px-6 py-2 rounded-2xl hover:bg-sky-900">
            Sign Up
          </button>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 bg-gray-800 rounded-lg p-4">
          <li className="hover:text-sky-500 cursor-pointer list-none">Home</li>
          <li className="hover:text-sky-500 cursor-pointer list-none">Course</li>
          <li className="hover:text-sky-500 cursor-pointer list-none">Testimony</li>
          <li className="hover:text-sky-500 cursor-pointer list-none">Contact</li>
          <button className="bg-sky-600 px-6 py-2 rounded-2xl hover:bg-sky-900 mt-2">
            Sign Up
          </button>
        </div>
      )}
    </nav>
  );
}
