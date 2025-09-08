// Make sure you have react-icons installed: npm install react-icons
import { BsBoxArrowUpRight } from 'react-icons/bs';
import { GoTrophy } from 'react-icons/go';
import { TbWaveSine } from 'react-icons/tb';
import React from 'react';
import { Link } from 'react-router-dom';

// Define the data for our cards to keep the JSX clean
const infoData = [
  {
    icon: <BsBoxArrowUpRight />,
    title: 'Notre Ambition',
    text: 'Nous visons une expansion géographique et des partenariats stratégiques pour assurer une croissance durable.',
  },
  {
    icon: <GoTrophy />,
    title: 'Notre Mission',
    text: 'Nous fournissons une connectivité fiable grâce à des services internet haut débit et des solutions de télécommunication de qualité.',
  },
  {
    icon: <TbWaveSine />,
    title: 'Nos valeurs',
    text: 'La satisfaction client est notre priorité. Nous assumons notre responsabilité sociale en soutenant des initiatives positives.',
  },
];

export const InfoSection = () => {
  return (
    // We add the `id` here for the scroll link to target
    <section id="info-section" className="bg-white py-20 px-8">
      <div className="max-w-6xl mx-auto">
        {/* The responsive grid container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {infoData.map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              {/* Icon */}
              <div className="bg-cyan-400 text-white p-6 rounded-full mb-6">
                {React.cloneElement(item.icon, { className: 'text-4xl' })}
              </div>
              {/* Title */}
              <h2 className="text-2xl font-prompt font-semibold text-cyan-500 mb-4">
                {item.title}
              </h2>
              {/* Text */}
              <p className="text-gray-600 font-mulish font-black mb-6 leading-relaxed">
                {item.text}
              </p>
              {/* Link */}
              <Link
                to="/a-propos-de-nous"
                className="font-bold font-opensans text-sm text-gray-800 hover:text-cyan-500 transition-colors"
              >
                EN SAVOIR PLUS ▸
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};