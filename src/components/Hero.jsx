const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white h-screen flex flex-col justify-center items-center text-center">
      <h1 className="text-5xl font-extrabold mb-4">Transform Your Business with IT Solutions</h1>
      <p className="text-xl mb-6">We provide innovative and cutting-edge IT services to help your business grow and thrive in the digital world.</p>
      <Link to="/services" className="bg-white text-indigo-600 py-3 px-8 rounded-lg text-lg font-semibold hover:bg-gray-100 transition duration-300">Explore Our Services</Link>
    </section>
  );
};
