"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-purple-600">
          Abdul Rehman
        </Link>

        {/* Hamburger Button (mobile) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden focus:outline-none"
        >
          {/* 3 lines icon */}
          <svg
            className="w-7 h-7 text-gray-800"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Links */}
        <div
          className={`${
            isOpen ? "block" : "hidden"
          } absolute top-16 left-0 w-full bg-white shadow-md md:shadow-none md:static md:block md:w-auto`}
        >
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6 p-6 md:p-0">
            <Link href="/" className="hover:text-purple-600">
              Home
            </Link>
            <Link href="/about" className="hover:text-purple-600">
              About
            </Link>
            <Link href="/services" className="hover:text-purple-600">
              Services
            </Link>
            <Link href="/contact" className="hover:text-purple-600">
              Contact
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
