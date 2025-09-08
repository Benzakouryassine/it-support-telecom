import jacopsLogo from '../assets/Jacops.png';
import proximusLogo from '../assets/Proximus_Logo.png';
import fiberklaarLogo from '../assets/Fiberklaar-blauw.webp';
import anetLogo from '../assets/A-Net.jpeg';
import unifiberLogo from '../assets/Unifiber.png';

const partners = [
  { name: 'Jacops', src: jacopsLogo },
  { name: 'Proximus', src: proximusLogo },
  { name: 'Fiberklaar', src: fiberklaarLogo },
  { name: 'A-Net', src: anetLogo },
  { name: 'Unifiber', src: unifiberLogo },
];

export const PartnersSection = () => {
  return (
    <section className="bg-white py-20">
      {/* Container with padding and centered content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <h2 className="text-center text-5xl font-bold font-prompt text-blue-900 mb-12">
          Ils nous ont fait confiance
        </h2>
        
        {/* Flex container for logos */}
        <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-12">
          {partners.map((partner) => (
            <div key={partner.name}>
              <img
                className="w-36 h-auto object-contain"
                src={partner.src}
                alt={partner.name}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};