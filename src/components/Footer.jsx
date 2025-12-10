import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-16 px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12">
        
        {/* Left Section: Logo and Social Media */}
        <div className="flex flex-col items-center md:items-start">
          <div className="flex items-center space-x-2 mb-6">
            <img src="https://via.placeholder.com/50" alt="Microtech Logo" className="w-12 h-12" /> {/* Replace with actual logo */}
            <h3 className="text-2xl font-extrabold text-blue-600">MICROTECH IT SOLUTIONS</h3>
          </div>
          <p className="text-gray-600 text-center md:text-left mb-6">Your trusted partner for technology, creativity, and business transformation success.</p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-600 hover:text-blue-600"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="text-gray-600 hover:text-blue-600"><i className="fab fa-linkedin-in"></i></a>
            <a href="#" className="text-gray-600 hover:text-blue-600"><i className="fab fa-youtube"></i></a>
            <a href="#" className="text-gray-600 hover:text-blue-600"><i className="fab fa-instagram"></i></a>
            <a href="#" className="text-gray-600 hover:text-blue-600"><i className="fab fa-twitter"></i></a>
          </div>
        </div>

        {/* Middle Section: Services */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-lg font-semibold text-blue-600 mb-4">Our Services</h3>
          <ul className="text-gray-600">
            <li><Link to="/services/web-development" className="hover:text-blue-600">Web Development</Link></li>
            <li><Link to="/services/flutter-app-development" className="hover:text-blue-600">Flutter App Development</Link></li>
            <li><Link to="/services/shopify-store-design" className="hover:text-blue-600">Shopify Store Design</Link></li>
            <li><Link to="/services/graphic-designing" className="hover:text-blue-600">Graphic Designing</Link></li>
            <li><Link to="/services/digital-marketing" className="hover:text-blue-600">Digital Marketing</Link></li>
            <li><Link to="/services/wordpress-development" className="hover:text-blue-600">WordPress Development</Link></li>
          </ul>
        </div>

        {/* Right Section: Useful Links */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-lg font-semibold text-blue-600 mb-4">Useful Links</h3>
          <ul className="text-gray-600">
            <li><Link to="/courses" className="hover:text-blue-600">Our Courses</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-blue-600">Privacy Policy</Link></li>
            <li><Link to="/terms-conditions" className="hover:text-blue-600">Term & Conditions</Link></li>
            <li><Link to="/about" className="hover:text-blue-600">About Us</Link></li>
            <li><Link to="/our-team" className="hover:text-blue-600">Our Team</Link></li>
            <li><Link to="/contact" className="hover:text-blue-600">Contact Us</Link></li>
          </ul>
        </div>

        {/* Subscription Section */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-lg font-semibold text-blue-600 mb-4">Subscribe Now</h3>
          <p className="text-gray-600 mb-6">Don't miss our future updates! Get Subscribed Today!</p>
          <form className="flex flex-col space-y-4 w-full max-w-xs">
            <input
              type="text"
              placeholder="Name"
              className="p-3 border border-gray-300 rounded-lg"
            />
            <input
              type="email"
              placeholder="Email"
              className="p-3 border border-gray-300 rounded-lg"
            />
            <button
              type="submit"
              className="bg-blue-700 text-white py-3 px-8 rounded-lg text-lg font-semibold hover:bg-blue-800 transition duration-300"
            >
              Send
            </button>
          </form>
        </div>
      </div>

      {/* Footer Copyright */}
      <div className="text-center text-gray-600 py-4 mt-10 border-t border-gray-300">
        <p>© Copyright 2025 Microtech. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
