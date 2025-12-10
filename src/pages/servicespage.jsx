const ServicesPage = () => {
  return (
    <section className="py-16 bg-gray-50">
      <h2 className="text-3xl font-semibold text-center mb-12">Our Services</h2>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
          <h3 className="text-2xl font-semibold">Web Development</h3>
          <p className="mt-4 text-gray-600">We create responsive and high-performing websites tailored to your needs.</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
          <h3 className="text-2xl font-semibold">Mobile App Development</h3>
          <p className="mt-4 text-gray-600">Our mobile applications are designed to engage users with smooth experiences on any device.</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
          <h3 className="text-2xl font-semibold">Digital Marketing</h3>
          <p className="mt-4 text-gray-600">Boost your online presence with our powerful digital marketing strategies.</p>
        </div>
      </div>
    </section>
  );
};

export default ServicesPage;
