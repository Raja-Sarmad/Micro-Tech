import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false); // State for the Services dropdown

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleServicesDropdown = () => {
    setIsServicesDropdownOpen(!isServicesDropdownOpen);
  };

  return (
    <header className="bg-blue-600 overflow-hidden text-white py-3 sticky top-0 z-50 shadow-md border-b-2 border-gray-800">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="text-3xl font-extrabold">
          <Link to="/">MicroTech</Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <Link to="/" className="text-lg hover:text-gray-200 transition duration-300">Home</Link>
          <Link to="/about" className="text-lg hover:text-gray-200 transition duration-300">About</Link>
          
          {/* Services Dropdown */}
          <div className="relative">
            <button
              className="text-lg hover:text-gray-200 transition duration-300"
              onClick={toggleServicesDropdown}
            >
              Services <i className={`fas fa-chevron-down ${isServicesDropdownOpen ? 'rotate-180' : ''}`}></i>
            </button>
            {isServicesDropdownOpen && (
              <div className="absolute bg-white text-black shadow-lg mt-2 rounded-lg py-2 w-48">
                <Link to="/services/web-development" className="block px-4 py-2 hover:bg-gray-100">Web Development</Link>
                <Link to="/services/flutter-app-development" className="block px-4 py-2 hover:bg-gray-100">Flutter App Development</Link>
                <Link to="/services/shopify-store-design" className="block px-4 py-2 hover:bg-gray-100">Shopify Store Design</Link>
                <Link to="/services/graphic-designing" className="block px-4 py-2 hover:bg-gray-100">Graphic Designing</Link>
                <Link to="/services/digital-marketing" className="block px-4 py-2 hover:bg-gray-100">Digital Marketing</Link>
                <Link to="/services/wordpress-development" className="block px-4 py-2 hover:bg-gray-100">WordPress Development</Link>
              </div>
            )}
          </div>

          <Link to="/contact" className="text-lg hover:text-gray-200 transition duration-300">Contact</Link>
        </nav>

        {/* Language Dropdown */}
        <div className="hidden md:flex items-center space-x-4">
          <span className="text-lg">EN</span>
          <div className="relative">
            <button className="text-lg bg-white text-blue-600 py-2 px-4 rounded-md hover:bg-gray-200 transition duration-300">
              <i className="fas fa-chevron-down"></i>
            </button>
          </div>
        </div>

        {/* Get the Quote Button */}
        <div className="hidden md:flex">
          <Link to="/contact" className="bg-blue-700 text-white py-2 px-6 rounded-lg hover:bg-blue-800 transition duration-300">
            Get The Quote
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-3xl">
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-blue-600 p-5 shadow-lg">
          <nav className="flex flex-col items-center">
            <Link to="/" className="text-lg py-2 hover:text-gray-200">Home</Link>
            <Link to="/about" className="text-lg py-2 hover:text-gray-200">About</Link>
            <div className="text-lg py-2">
              Services
              <div className="flex flex-col space-y-2 pl-4">
                <Link to="/services/web-development" className="text-lg">Web Development</Link>
                <Link to="/services/flutter-app-development" className="text-lg">Flutter App Development</Link>
                <Link to="/services/shopify-store-design" className="text-lg">Shopify Store Design</Link>
                <Link to="/services/graphic-designing" className="text-lg">Graphic Designing</Link>
                <Link to="/services/digital-marketing" className="text-lg">Digital Marketing</Link>
                <Link to="/services/wordpress-development" className="text-lg">WordPress Development</Link>
              </div>
            </div>
            <Link to="/contact" className="text-lg py-2 hover:text-gray-200">Contact</Link>
            <div className="text-lg py-2">EN</div>
            <Link to="/contact" className="bg-blue-700 text-white py-2 px-6 rounded-lg mt-4 hover:bg-blue-800 transition duration-300">
              Get The Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
