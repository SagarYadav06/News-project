import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-6 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} NewsApp. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
