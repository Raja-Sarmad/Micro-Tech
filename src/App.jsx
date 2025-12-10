import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'; // Correct import for React Router
import Header from './components/Header'; // Ensure the file exists and is correctly named
import Footer from './components/Footer'; // Ensure the file exists and is correctly named
import HomePage from './pages/homepage';  // Ensure 'HomePage.js' exists in the 'pages' directory
import AboutPage from './pages/aboutpage';  // Ensure 'AboutPage.js' exists in the 'pages' directory
import ServicesPage from './pages/servicespage';  // Ensure 'ServicesPage.js' exists in the 'pages' directory
import ContactPage from './pages/Contactpage';  // Ensure 'ContactPage.js' exists in the 'pages' directory
import WebDevelopmentPage from './pages/WebDevelopmentPage';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />  {/* Home Page Route */}
        <Route path="/about" element={<AboutPage />} />  {/* About Page Route */}
        <Route path="/services" element={<ServicesPage />} />  {/* Services Page Route */}
        <Route path="/contact" element={<ContactPage />} />  {/* Contact Page Route */}
        <Route path="/services/web-development" element={<WebDevelopmentPage />} />  {/* Web Development Page Route */}
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;

