import React from 'react';
import { Link } from 'react-router-dom';

const WebDevelopmentPage = () => {
  return (
    <div className="container mx-auto p-8">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center w-full h-screen flex flex-col justify-center items-center text-center text-white"
        style={{
          backgroundImage: 'url(https://via.placeholder.com/1500x800)', // Replace with your image path
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div> {/* Overlay for darkening background */}
        <div className="relative z-10 px-4 sm:px-0">
          <h1 className="text-5xl font-extrabold mb-4">Web Development</h1>
          <p className="text-xl mb-6">
            We create responsive, high-quality websites that combine design and functionality to deliver engaging, user-friendly, and business-focused digital experiences.
          </p>
          <Link
            to="/contact"
            className="bg-blue-600 text-white py-3 px-6 rounded-lg text-lg font-semibold hover:bg-blue-700 transition duration-300"
          >
            Contact Us +
          </Link>
        </div>
      </section>

      {/* Process and Steps Section */}
      <section className="py-16 bg-gray-50">
        <h2 className="text-3xl font-semibold text-center mb-12">Web Development Process & Steps</h2>
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
          {/* Planning & Requirement Analysis Card */}
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <i className="fas fa-globe text-4xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-semibold mb-4">Planning & Requirement Analysis</h3>
            <p className="text-gray-600">
              Understanding business goals, target audience, and defining clear project requirements for effective development.
            </p>
          </div>

          {/* Design & Wireframing Card */}
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <i className="fas fa-paint-brush text-4xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-semibold mb-4">Design & Wireframing</h3>
            <p className="text-gray-600">
              Creating intuitive layouts, engaging UI/UX designs, and user-friendly prototypes tailored to client needs.
            </p>
          </div>

          {/* Development & Coding Card */}
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <i className="fas fa-code text-4xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-semibold mb-4">Development & Coding</h3>
            <p className="text-gray-600">
              Building responsive, scalable, and secure websites using modern technologies and coding best practices.
            </p>
          </div>

          {/* Testing & Quality Assurance Card */}
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <i className="fas fa-check-circle text-4xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-semibold mb-4">Testing & Quality Assurance</h3>
            <p className="text-gray-600">
              Ensuring flawless performance with bug testing, speed optimization, security checks, and cross-browser compatibility.
            </p>
          </div>

          {/* Deployment & Maintenance Card */}
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <i className="fas fa-cogs text-4xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-semibold mb-4">Deployment & Maintenance</h3>
            <p className="text-gray-600">
              Launching the website successfully and providing continuous support, updates, and improvements for long-term growth.
            </p>
          </div>
        </div>
      </section>
      <section className="py-16 bg-blue-600 text-white text-center">
        <h2 className="text-4xl font-semibold mb-4">Complete Development Journey</h2>
        <p className="text-xl mb-6">
          From planning to deployment, we guide you through every step of the development journey to ensure success.
        </p>
        <Link
          to="/contact"
          className="bg-white text-blue-600 py-3 px-6 rounded-lg text-lg font-semibold hover:bg-gray-100 transition duration-300"
        >
          Contact Us
        </Link>
      </section>

      {/* How it Works Section */}
      <section className="py-16 bg-white">
        <h2 className="text-3xl font-semibold text-center mb-4 text-blue-600">How it Works</h2>
        <h3 className="text-4xl font-bold text-center mb-6">
          We Have Simple <span className="text-blue-600">Steps</span> To Get Started Easily.
        </h3>
        <p className="text-xl text-center mb-6">
          We deliver the best solutions and showcase projects built with quality and precision.
        </p>

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="bg-blue-50 p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <i className="fas fa-check-circle text-4xl text-blue-600 mb-4"></i>
            <h4 className="text-xl font-semibold mb-4">Step 1: Initial Consultation</h4>
            <p className="text-gray-600">
              We start with a detailed consultation to understand your business goals and project requirements.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-blue-50 p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <i className="fas fa-laptop-code text-4xl text-blue-600 mb-4"></i>
            <h4 className="text-xl font-semibold mb-4">Step 2: Design & Development</h4>
            <p className="text-gray-600">
              Our team works on creating the design and develops a fully functional website tailored to your needs.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-blue-50 p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
            <i className="fas fa-rocket text-4xl text-blue-600 mb-4"></i>
            <h4 className="text-xl font-semibold mb-4">Step 3: Testing & Launch</h4>
            <p className="text-gray-600">
              After testing and optimizing, we launch the website, ensuring it works flawlessly on all devices.
            </p>
          </div>
        </div>
        
      </section>
      

      {/* Steps Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {/* Step 1 */}
        <div className="flex items-center bg-gradient-to-r from-indigo-500 to-purple-600 p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
          <div className="flex-shrink-0">
            <h4 className="text-4xl font-semibold text-white mb-4">01</h4>
          </div>
          <div>
            <h5 className="text-xl font-semibold text-white mb-4">Send us Message</h5>
            <p className="text-white mb-4">
              Simply reach out to us with your project details, requirements, or ideas. Our team will carefully review your request and connect with you promptly to discuss further.
            </p>
            <a href="#contact" className="text-white font-semibold hover:underline mt-4 block">
              Send Message
            </a>
          </div>
          <div className="ml-6">
            <img
              src="https://via.placeholder.com/80" // Replace with your icon/image
              alt="Send Message Icon"
            />
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex items-center bg-gradient-to-r from-pink-500 to-red-500 p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
          <div className="flex-shrink-0">
            <h4 className="text-4xl font-semibold text-white mb-4">02</h4>
          </div>
          <div>
            <h5 className="text-xl font-semibold text-white mb-4">Discuss With Us</h5>
            <p className="text-white mb-4">
              We’ll schedule a detailed discussion to understand your goals, challenges, and vision. Together, we’ll create the right strategy and craft the perfect solution for your needs.
            </p>
            <a href="#contact" className="text-white font-semibold hover:underline mt-4 block">
              Discuss With Team
            </a>
          </div>
          <div className="ml-6">
            <img
              src="https://via.placeholder.com/80" // Replace with your icon/image
              alt="Discuss Icon"
            />
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex items-center bg-gradient-to-r from-purple-500 to-indigo-500 p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
          <div className="flex-shrink-0">
            <h4 className="text-4xl font-semibold text-white mb-4">03</h4>
          </div>
          <div>
            <h5 className="text-xl font-semibold text-white mb-4">Make a Payment!</h5>
            <p className="text-white mb-4">
              Once everything is finalized, you can confirm by making a secure payment. This allows us to officially start your project and deliver exceptional results without delays.
            </p>
            <a href="#contact" className="text-white font-semibold hover:underline mt-4 block">
              Contact Us
            </a>
          </div>
          <div className="ml-6">
            <img
              src="https://via.placeholder.com/80" // Replace with your icon/image
              alt="Payment Icon"
            />
          </div>
        </div>
      </div>
      <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
        {/* Left Side: Text */}
        <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
          <h2 className="text-3xl font-semibold text-blue-600 mb-4">Why Choose Us</h2>
          <h3 className="text-4xl font-bold text-black mb-6">
            Committed To <span className="text-blue-600">Quality</span> And Results
          </h3>
          <p className="text-xl text-gray-600 mb-6">
            We are fully committed to delivering exceptional quality services, ensuring measurable results that consistently exceed client expectations and goals.
          </p>

          {/* Cards Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
              <div className="flex items-center mb-4">
                <i className="fas fa-user-tie text-4xl text-blue-600 mr-4"></i>
                <h4 className="text-xl font-semibold">Expert Team Member</h4>
              </div>
              <p className="text-gray-600">
                Our skilled professionals bring extensive knowledge, creativity, and dedication to deliver reliable solutions tailored to client needs.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
              <div className="flex items-center mb-4">
                <i className="fas fa-headset text-4xl text-blue-600 mr-4"></i>
                <h4 className="text-xl font-semibold">Reliable Customer Support</h4>
              </div>
              <p className="text-gray-600">
                We provide responsive, friendly, and effective support, ensuring every client receives timely assistance and complete satisfaction always.
              </p>
            </div>
          </div>

          <div className="text-center mt-6">
            <a
              href="#explore"
              className="bg-blue-600 text-white py-3 px-6 rounded-lg text-lg font-semibold hover:bg-blue-700 transition duration-300"
            >
              Explore More +
            </a>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="md:w-1/2 flex justify-center items-center">
          <div className="relative">
            <img
              src="https://via.placeholder.com/400x400" // Replace with your image path
              alt="Team"
              className="rounded-full border-8 border-blue-600 shadow-lg"
            />
            <div className="absolute top-0 right-0 text-white bg-purple-600 rounded-full px-4 py-2 text-lg font-semibold">
              Since 2016
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        {/* Section Title */}
        <h2 className="text-3xl font-semibold text-blue-600 mb-4">Testimonials</h2>
        <h3 className="text-4xl font-bold text-black mb-6">
          Few of Our Client’s feedback <span className="text-blue-600">from valued users!</span>
        </h3>

        {/* Client Review */}
        <div className="flex justify-center items-center space-x-6">
          <div className="w-full max-w-md p-8 bg-gray-50 rounded-lg shadow-lg">
            <p className="text-xl text-gray-600 mb-6">
              "MicroTech exceeded my expectations with their professionalism and timely delivery. Their smart solutions improved our efficiency and accelerated business growth."
            </p>

            {/* Client Name and Image */}
            <div className="flex items-center space-x-4">
              <img
                src="https://via.placeholder.com/80" // Replace with the actual client's image URL
                alt="Client"
                className="rounded-full w-16 h-16"
              />
              <div>
                <p className="text-lg font-semibold text-black">Sarah Ahmed</p>
                <p className="text-sm text-gray-500">Client</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pagination Dots (Optional, as in the design) */}
        <div className="flex justify-center mt-6">
          <div className="w-3 h-3 bg-blue-600 rounded-full mx-1"></div>
          <div className="w-3 h-3 bg-gray-300 rounded-full mx-1"></div>
          <div className="w-3 h-3 bg-gray-300 rounded-full mx-1"></div>
        </div>
      </div>
    </section>
    </div>
    
    
  );
};

export default WebDevelopmentPage;
