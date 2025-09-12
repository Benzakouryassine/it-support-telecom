import { Navigation } from './Navigation';
import React from 'react';
import heroBackground from '../assets/Fibre_Atkana_Telecom.webp';


// Define the types for the component's props
type HeaderProps = {
  size: 'full' | 'banner'; // The header can be one of two sizes
  children?: React.ReactNode; // Optional children to render inside
};

export const Header = ({ size, children }: HeaderProps) => {
  // Determine the height class based on the 'size' prop
  const heightClass = size === 'full' ? 'h-screen min-h-[605px]' : 'h-80'; // h-screen for full, h-80 (320px) for banner

  return (
    <header
      className={`relative ${heightClass} bg-cover bg-center flex flex-col`}
      style={{ backgroundImage: `url(${heroBackground})`, backgroundColor: "#071028" }}
    >
      <div className="absolute inset-0 bg-black opacity-50 z-0"></div>
      
      <Navigation />

      {/* Render children (like the homepage title) if they exist */}
      {children && (
        <div className="relative z-10 flex-grow flex flex-col text-center text-white p-4">
          {/* Spacer div pushes content down from the top */}
          <div className="flex-grow-[0.5]" />
          
          {/* Your content (h1, p, buttons, arrow) will be vertically centered here */}
          <div className="flex flex-col items-center flex-grow justify-between">
            {children}
          </div>

          {/* Larger spacer pushes content up from the bottom */}
          <div className="flex-grow-[1]" />
        </div>
      )}
    </header>
  );
};