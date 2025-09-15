import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex gap-6">
      <a href="#" className="hover:text-gray-200">
        Home
      </a>
      <a href="#" className="hover:text-gray-200">
        About
      </a>
      <a href="#" className="hover:text-gray-200">
        Contact
      </a>
    </nav>
  );
}
