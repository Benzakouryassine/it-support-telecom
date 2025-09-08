import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

export const TopBar = () => {
  const address = 'Avenue Louise 367, Bruxelles';
  const phone = '+32 479 75 06 25';
  const email = 'info@itsupporttelecom.com';

  const googleMapsUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}`;
  const phoneUrl = `tel:${phone.replace(/\s/g, '')}`; // The tel: protocol works best without spaces
  const emailUrl = `mailto:${email}`;
  
  return (
    <div className="hidden md:flex bg-gray-900 h-10 font-opensans text-white font-medium text-base py-2 px-4 justify-center space-x-6">
      <a
        href={googleMapsUrl}
        target="_blank" // Opens the link in a new tab
        rel="noopener noreferrer" // Security best practice for new tabs
        className="flex items-center space-x-1 group"
      >
        <FaMapMarkerAlt className="text-cyan-600 group-hover:text-cyan-500 transition-colors" />
        <span className="group-hover:text-cyan-500 transition-colors">{address}</span>
      </a>
      {/* Phone Link */}
      <a href={phoneUrl} className="flex items-center space-x-1 group">
        <FaPhoneAlt className="text-cyan-600 group-hover:text-cyan-500 transition-colors" />
        <span className=" group-hover:text-cyan-500 transition-colors">{phone}</span>
      </a>

      {/* Email Link */}
      <a href={emailUrl} className="flex items-center space-x-1 group">
        <FaEnvelope className="text-cyan-600 group-hover:text-cyan-500 transition-colors" />
        <span className=" group-hover:text-cyan-500 transition-colors">{email}</span>
      </a>
    </div>
  );
};