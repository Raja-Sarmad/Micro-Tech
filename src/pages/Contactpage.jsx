import React from "react";

const ContactPage = () => {
  return (
    <div>
      {/* Background Image Section */}
      <section
        className="relative py-32 bg-cover bg-center"
        style={{
          backgroundImage: 'url("/path-to-your-image.jpg")', // Replace with your image path
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div> {/* Overlay */}
        <div className="relative container mx-auto text-center text-white">
          <h2 className="text-4xl font-semibold mb-6">Contact Us</h2>
          <p className="text-lg mb-8">
            Get in touch with our expert team today to discuss your project, share your ideas, and start building something exceptional.
          </p>
          <a href="#contact-form" className="inline-block bg-blue-500 text-white text-lg py-3 px-6 rounded-md hover:bg-blue-600 transition">
            About Us
          </a>
        </div>
      </section>

      {/* Contact Info and Form Section */}
      <section id="contact-form" className="py-16 bg-white">
        <div className="container mx-auto text-center">
          <h3 className="text-3xl font-semibold mb-4">Grow Your Business With Our Expertise</h3>
          <p className="text-lg mb-8">
            We understand the importance of approaching each work integrally and believe in the power of simple.
          </p>

          <div className="flex justify-center space-x-16 mb-12">
            {/* Contact Details */}
            <div className="flex flex-col items-center">
              <div className="text-blue-600 mb-4">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <h4 className="font-semibold">Office Address</h4>
              <p className="text-lg">Faisal colony inside star school near women's university, Bahawalpur, Pakistan</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="text-blue-600 mb-4">
                <i className="fas fa-phone-alt"></i>
              </div>
              <h4 className="font-semibold">Telephone Number</h4>
              <p className="text-lg">0308-6608293</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="text-blue-600 mb-4">
                <i className="fas fa-envelope"></i>
              </div>
              <h4 className="font-semibold">Mail Address</h4>
              <p className="text-lg">microtechitsolutions1@gmail.com</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="max-w-4xl mx-auto">
            <form className="space-y-4">
              <div className="flex space-x-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  className="w-full py-3 px-5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="w-full py-3 px-5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex space-x-4">
                <select
                  name="subject"
                  className="w-full py-3 px-5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Subject</option>
                  <option value="inquiry">Inquiry</option>
                  <option value="support">Support</option>
                </select>
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone No"
                  className="w-full py-3 px-5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <textarea
                name="message"
                placeholder="Message"
                rows="5"
                className="w-full py-3 px-5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>

              <button
                type="submit"
                className="w-full py-3 bg-blue-500 text-white text-lg rounded-md hover:bg-blue-600 transition"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
