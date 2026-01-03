import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-xl font-bold text-blue-600">
          NewsApp
        </h1>

        {/* Menu */}
        <ul className="flex gap-6 text-gray-700 font-medium">
          <li className="hover:text-blue-600 cursor-pointer">Home</li>
          <li className="hover:text-blue-600 cursor-pointer">World</li>
          <li className="hover:text-blue-600 cursor-pointer">Sports</li>
          <li className="hover:text-blue-600 cursor-pointer">Tech</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
