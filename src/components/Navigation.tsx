import {
  FaBars,
  FaEnvelope,
  FaGlobe,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTimes,
} from "react-icons/fa"; // Placeholder for the logo
import { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // Import Link

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Cleanup function to reset the style when the component unmounts
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  const navLinks = [
    { to: '/', text: 'Home' },
    { to: '/a-propos-de-nous', text: 'À Propos De Nous' },
    { to: '/contact', text: 'Contact' },
  ];
  
  const contactInfo = {
    address: 'Avenue Louise 367, Bruxelles',
    phone: '+32 479 75 06 25',
    email: 'info@itsupporttelecom.com',
    mapsUrl: `https://www.google.com/maps?q=${encodeURIComponent('Avenue Louise 367, Bruxelles')}`,
    phoneUrl: `tel:+32479750625`,
    emailUrl: `mailto:info@itsupporttelecom.com`,
  };
  return (
    <>
      {/* --- Main Navigation Bar --- */}
      <nav className="relative z-20 p-4 flex justify-between items-center text-white bg-transparent">
        <Link to="/" className="flex items-center space-x-3">
          <FaGlobe className="text-cyan-400 text-5xl" />
          <span className="font-mulish text-xl font-bold">IT Support Telecom</span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-8 font-opensans">
          {navLinks.map(link => (
            <li key={link.to}><Link to={link.to} className="hover:text-cyan-400 transition-colors">{link.text}</Link></li>
          ))}
        </ul>
        
        {/* Mobile Hamburger Button */}
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(true)} aria-label="Open navigation menu">
            <FaBars className="text-3xl" />
          </button>
        </div>
      </nav>

      {/* --- Full-Screen Mobile Menu Overlay --- */}
      <div
        className={`fixed inset-0 z-50 bg-gray-900/90 backdrop-blur-sm flex flex-col p-4 transition-opacity duration-300 ease-in-out ${
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Menu Header */}
        <div className="flex justify-between items-center text-white">
          <div className="flex items-center space-x-3">
            <FaGlobe className="text-cyan-400 text-4xl" />
            <span className="font-mulish text-lg font-bold">IT Support Telecom</span>
          </div>
          <button onClick={() => setIsMenuOpen(false)} aria-label="Close navigation menu">
            <FaTimes className="text-3xl" />
          </button>
        </div>

        {/* Centered Navigation Links */}
        <div className="flex-grow flex flex-col items-center justify-center gap-6 text-white">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className="font-prompt text-3xl font-semibold hover:text-cyan-400 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.text}
            </Link>
          ))}
        </div>

        {/* Bottom Contact Info */}
        <div className="flex flex-col items-center gap-4 text-sm text-gray-300 pb-4">
          <a href={contactInfo.mapsUrl} className="flex items-center gap-3 hover:text-white">
            <FaMapMarkerAlt className="text-cyan-400" /> {contactInfo.address}
          </a>
          <a href={contactInfo.phoneUrl} className="flex items-center gap-3 hover:text-white">
            <FaPhoneAlt className="text-cyan-400" /> {contactInfo.phone}
          </a>
          <a href={contactInfo.emailUrl} className="flex items-center gap-3 hover:text-white">
            <FaEnvelope className="text-cyan-400" /> {contactInfo.email}
          </a>
        </div>
      </div>
    </>
  );
};