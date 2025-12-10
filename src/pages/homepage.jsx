import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const HomePage = () => {
  // Initialize AOS
  AOS.init();

  return (
    <div>
      {/* Hero Section */}
      <section
        className="bg-[url('.src/assets/h3-bg-slider1.jpg')]text-blue-00 h-screen flex flex-col md:flex-row justify-center items-center text-center md:text-left p-7"
        data-aos="fade-up" // Fade effect for the section when it comes into view
      >
        {/* Left Side: Text Section */}
        <div
          className="md:w-1/2 flex flex-col items-center md:items-start space-y-"
          data-aos="fade-right" // Slide-in effect from the right side for the text block
        >
          <h1
            className="text-5xl font-extrabold leading-tight"
            data-aos="fade-up" // Fade effect on the title when it comes into view
            data-aos-delay="200" // Delay for more smoothness
          >
            Best IT <span className="text-blue-300">Solution</span> Company
          </h1>
          <p
            className="text-xl mb-6"
            data-aos="fade-up" // Fade effect on paragraph
            data-aos-delay="400" // Delay for paragraph
          >
            Get the most of innovation in IT services delivering reliable solutions and seamless digital experiences.
          </p>
          <div className="space-x-4 mb-6">
            <Link
              to="/about"
              className="bg-white-400 text-white py-3 px-8 rounded-lg text-lg font-semibold hover:bg-white-800 transition duration-300"
              data-aos="zoom-in" // Zoom effect for the About Us button
              data-aos-delay="600"
            >
              About Us
            </Link>
            <Link
              to="/services"
              className="bg-transparent border-2 border-white text-white py-3 px-8 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition duration-300"
              data-aos="zoom-in" // Zoom effect for the Services button
              data-aos-delay="800"
            >
              Our Services
            </Link>
          </div>
        </div>

        {/* Right Side: Image Section */}
        <div
          className="md:w-1/2 mt-10 md:mt-0 flex justify-center items-center"
          data-aos="fade-left" // Fade in effect from the left side for the image
          data-aos-delay="500" // Delay for the image to appear after the text
        >
          <img
            src="src/assets/h2-blog1-840x630.jpg" // Replace with your image URL
            alt="Team"
            className="w-full max-w-lg"
          />
        </div>
      </section>

      <section className="bg-white text-gray-800 py-16 px-10" data-aos="fade-up">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        {/* Left Section: Image */}
        <div
          className="md:w-1/2 flex justify-center items-center mb-10 md:mb-0"
          data-aos="fade-right" // Image slides in from the right
          data-aos-delay="200" // Delay for the image
        >
          <img
            src="https://microtech.org.pk/wp-content/uploads/2022/12/h7-banner2.png" // Replace with your image URL
            alt="About Image"
            className="rounded-full border-8 border-blue-500 shadow-lg"
          />
        </div>

        {/* Right Section: Text */}
        <div
          className="md:w-1/2 text-center md:text-left"
          data-aos="fade-left" // Text fades in from the left
          data-aos-delay="400" // Delay for the text
        >
          <h2 className="text-3xl font-extrabold text-blue-600 mb-4">
            We Are Trusted IT Solutions & Digital Services Company
          </h2>
          <p className="text-xl mb-6">
            At MicroTech, we provide trusted IT solutions and digital services designed to empower businesses, enhance performance, strengthen security, and drive growth through innovation, reliability, and customer-focused technology strategies tailored to unique needs.
          </p>

          {/* Services & Guarantee */}
          <div
            className="flex space-x-8 mb-6"
            data-aos="fade-up" // Fade up animation for the icons
            data-aos-delay="600"
          >
            <div className="flex items-center">
              <i className="fas fa-sync-alt text-blue-600 text-2xl mr-2"></i>
              <span className="text-lg font-semibold">Moneyback Guarantee</span>
            </div>
            <div className="flex items-center">
              <i className="fas fa-headset text-blue-600 text-2xl mr-2"></i>
              <span className="text-lg font-semibold">Technical Support</span>
            </div>
          </div>

          {/* Progress Bars */}
          <div className="space-y-4">
            <div
              data-aos="fade-up"
              data-aos-delay="400" // Delay to make it appear after text
            >
              <p className="font-semibold text-lg">Analytics</p>
              <div className="w-full bg-gray-200 h-2 rounded-lg">
                <div
                  className="bg-blue-600 h-2 rounded-lg"
                  style={{ width: '95%' }}
                ></div>
              </div>
            </div>
            <div
              data-aos="fade-up"
              data-aos-delay="400" // Delay for the second progress bar
            >
              <p className="font-semibold text-lg">Development</p>
              <div className="w-full bg-gray-200 h-2 rounded-lg">
                <div
                  className="bg-blue-600 h-2 rounded-lg"
                  style={{ width: '85%' }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

      {/* Services Section */}
      <section className="bg-gray-50 py-16 px-10">
        <h2 className="text-3xl font-extrabold text-center text-blue-600 mb-12">We Are Offering All Kinds of IT Solutions Services</h2>
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
          {/* Service Card 1 */}
          <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <i className="fas fa-laptop-code text-4xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-semibold mb-4">Web Development</h3>
            <p className="text-gray-600 mb-4">
              We create modern, responsive, and high-performing websites tailored to meet business goals effectively.
            </p>
            <Link
              to="/services/web-development"
              className="text-blue-600 font-semibold hover:underline"
            >
              Learn More →
            </Link>
          </div>
          {/* Service Card 2 */}
          <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <i className="fas fa-paint-brush text-4xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-semibold mb-4">Graphic Designing</h3>
            <p className="text-gray-600 mb-4">
              We design eye-catching and user-friendly graphic designs to visually communicate your brand identity.
            </p>
            <Link
              to="/services/graphic-designing"
              className="text-blue-600 font-semibold hover:underline"
            >
              Learn More →
            </Link>
          </div>
          {/* Service Card 3 */}
          <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <i className="fas fa-bullhorn text-4xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-semibold mb-4">Digital Marketing</h3>
            <p className="text-gray-600 mb-4">
              We create effective marketing strategies to enhance your online presence and grow your business.
            </p>
            <Link
              to="/services/digital-marketing"
              className="text-blue-600 font-semibold hover:underline"
            >
              Learn More →
            </Link>
          </div>
          {/* Service Card 4 */}
          <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <i className="fas fa-book text-4xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-semibold mb-4">Thesis Writing Help</h3>
            <p className="text-gray-600 mb-4">
              We provide expert writing assistance to help students with their thesis and research papers.
            </p>
            <Link
              to="/services/thesis-writing"
              className="text-blue-600 font-semibold hover:underline"
            >
              Learn More →
            </Link>
          </div>
          {/* Service Card 5 */}
          <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <i className="fas fa-mobile-alt text-4xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-semibold mb-4">Flutter App Development</h3>
            <p className="text-gray-600 mb-4">
              We build scalable cross-platform mobile apps with Flutter to engage users and optimize experiences.
            </p>
            <Link
              to="/services/flutter-app-development"
              className="text-blue-600 font-semibold hover:underline"
            >
              Learn More →
            </Link>
          </div>
          {/* Service Card 6 */}
          <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition duration-300">
            <div className="mb-4">
              <i className="fas fa-store text-4xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-semibold mb-4">Shopify Store Development</h3>
            <p className="text-gray-600 mb-4">
              We develop fully functional, customizable, and optimized Shopify stores for businesses.
            </p>
            <Link
              to="/services/shopify-store-development"
              className="text-blue-600 font-semibold hover:underline"
            >
              Learn More →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-white py-16 px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          {/* Left Section: Text */}
          <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
            <h2 className="text-3xl font-extrabold text-blue-600 mb-4">
              Committed To <span className="text-purple-600">Quality</span> And Results
            </h2>
            <p className="text-xl mb-6">
              We are fully committed to delivering exceptional quality services, ensuring measurable results that consistently exceed client expectations and goals.
            </p>

            {/* Services */}
            <div className="space-y-6">
              <div className="flex items-center">
                <i className="fas fa-user-tie text-blue-600 text-3xl mr-4"></i>
                <div>
                  <h3 className="font-semibold text-lg">Expert Team Member</h3>
                  <p className="text-gray-600">
                    Our skilled professionals bring extensive knowledge, creativity, and dedication to deliver reliable solutions tailored to client needs.
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <i className="fas fa-headset text-blue-600 text-3xl mr-4"></i>
                <div>
                  <h3 className="font-semibold text-lg">Reliable Customer Support</h3>
                  <p className="text-gray-600">
                    We provide responsive, friendly, and effective support, ensuring every client receives timely assistance and complete satisfaction always.
                  </p>
                </div>
              </div>
            </div>

            {/* Explore More Button */}
            <Link
              to="/about"
              className="bg-blue-700 text-white py-2 px-6 rounded-lg text-lg font-semibold hover:bg-blue-800 transition duration-300 mt-8 inline-block"
            >
              Explore More →
            </Link>
          </div>

          {/* Right Section: Image */}
          <div className="md:w-1/2 flex justify-center items-center">
            <div className="rounded-full border-8 border-purple-600 p-4">
              <img
                src="src/assets/h3-banner1-650x650.jpg" // Replace with your image URL
                alt="Team"
                className="rounded-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="relative bg-white py-16 px-10">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h2 className="text-3xl font-extrabold text-blue-600 mb-6">Ready to Boost Your Success with IT Solutions</h2>
          <p className="text-xl text-gray-600 mb-10">
            We deliver tailored IT services designed for your business needs — connect with us today for trusted solutions.
          </p>

          {/* Stats Cards Container */}
          <div className="relative z-10 border-4 border-blue-600 p-8 rounded-lg flex justify-around space-x-8 mx-auto w-full max-w-screen-lg">
            {/* Stat 1: Happy Clients */}
            <div className="flex flex-col items-center space-y-3 p-6 bg-blue-100 rounded-lg shadow-lg">
              <i className="fas fa-users text-5xl text-blue-600 bg-blue-200 rounded-full p-4"></i>
              <h3 className="font-semibold text-2xl text-blue-600">2K+ Happy Clients</h3>
            </div>
            {/* Stat 2: Team Members */}
            <div className="flex flex-col items-center space-y-3 p-6 bg-blue-100 rounded-lg shadow-lg">
              <i className="fas fa-users text-5xl text-blue-600 bg-blue-200 rounded-full p-4"></i>
              <h3 className="font-semibold text-2xl text-blue-600">20+ Team Members</h3>
            </div>
            {/* Stat 3: Winner Awards */}
            <div className="flex flex-col items-center space-y-3 p-6 bg-blue-100 rounded-lg shadow-lg">
              <i className="fas fa-trophy text-5xl text-blue-600 bg-blue-200 rounded-full p-4"></i>
              <h3 className="font-semibold text-2xl text-blue-600">10+ Winner Awards</h3>
            </div>
            {/* Stat 4: Projects Completed */}
            <div className="flex flex-col items-center space-y-3 p-6 bg-blue-100 rounded-lg shadow-lg">
              <i className="fas fa-briefcase text-5xl text-blue-600 bg-blue-200 rounded-full p-4"></i>
              <h3 className="font-semibold text-2xl text-blue-600">2K+ Projects Completed</h3>
            </div>
          </div>
        </div>

        {/* Contact Button */}
        <div className="text-center mt-12">
          <Link
            to="/contact"
            className="bg-blue-700 text-white py-3 px-8 rounded-lg text-lg font-semibold hover:bg-blue-800 transition duration-300"
          >
            Contact Us
          </Link>
        </div>
         {/* Leadership Section */}
      <section className="bg-white py-16 px-10">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-blue-600 mb-6">Leadership Team</h2>
          <p className="text-xl text-gray-600 mb-12">
            Innovative Thinkers, Trusted Professionals
          </p>

          {/* Team Members */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
            <div className="bg-blue-100 p-6 rounded-lg shadow-lg">
              <img
                src="https://via.placeholder.com/200" // Replace with your team member image URL
                alt="Syed Ali Shah"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="font-semibold text-xl mb-2">Syed Ali Shah</h3>
              <p className="text-lg text-blue-600">Chairman</p>
              <p className="text-gray-600 mt-2">
                Guides the company with vision and integrity, ensuring strategies, and goals with thoughtful planning come true!
              </p>
            </div>

            <div className="bg-blue-100 p-6 rounded-lg shadow-lg">
              <img
                src="https://via.placeholder.com/200" // Replace with your team member image URL
                alt="Ahmad Saeed"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="font-semibold text-xl mb-2">Ahmad Saeed</h3>
              <p className="text-lg text-blue-600">COO</p>
              <p className="text-gray-600 mt-2">
                Oversees daily operations and develops strategies that ensure our company runs efficiently and profitably.
              </p>
            </div>

            <div className="bg-blue-100 p-6 rounded-lg shadow-lg">
              <img
                src="https://via.placeholder.com/200" // Replace with your team member image URL
                alt="Usama Shahzad"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="font-semibold text-xl mb-2">Usama Shahzad</h3>
              <p className="text-lg text-blue-600">CFO</p>
              <p className="text-gray-600 mt-2">
                Manages financial strategy, planning, and record-keeping to ensure long-term profitability and growth.
              </p>
            </div>

            <div className="bg-blue-100 p-6 rounded-lg shadow-lg">
              <img
                src="https://via.placeholder.com/200" // Replace with your team member image URL
                alt="Ali Raza"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="font-semibold text-xl mb-2">Ali Raza</h3>
              <p className="text-lg text-blue-600">Manager</p>
              <p className="text-gray-600 mt-2">
                Responsible for managing teams and ensuring smooth collaboration among departments to achieve company goals.
              </p>
            </div>
          </div>
          <section className="bg-white py-16 px-10">
  <div className="max-w-7xl mx-auto text-center">
    <h2 className="text-3xl font-extrabold text-blue-600 mb-6">
      Few of Our Client’s feedback <span className="text-blue-800">from valued users!</span>
    </h2>
    <p className="text-xl text-gray-600 mb-12">
      Clients Reviews:
    </p>

    {/* Testimonial Flexbox Layout */}
    <div className="flex flex-col md:flex-row justify-center items-center space-y-6 md:space-x-10 md:space-y-0">
      {/* Left side - Text Content */}
      <div className="w-full md:w-1/2 text-left">
        <p className="text-xl text-gray-600 mb-6">
          "MicroTech exceeded my expectations with their professionalism and timely delivery. Their smart solutions improved our efficiency and accelerated business growth."
        </p>
        <p className="text-lg font-semibold text-blue-600">Sarah Ahmed</p>
      </div>

      {/* Right side - Image */}
      <div className="w-full md:w-1/2 flex justify-center items-center mb-6 md:mb-0">
        <img
          src="src/assets/testimonial-01.jpg" // Replace with the correct image URL
          alt="Sarah Ahmed"
          className="w-32 h-32 rounded-full object-cover border-4 border-blue-600"
        />
      </div>
    </div>
  </div>
</section>

        </div>
      </section>
      </section>
    </div>
    
  );
};

export default HomePage;
