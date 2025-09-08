// import { FaArrowDown } from "react-icons/fa";
// import { Navigation } from "./Navigation";
// import { Link } from "react-router-dom";

// export const HeroSection = () => {
//   return (
//     <div
//       className="relative h-screen bg-cover bg-center flex flex-col"
//       style={{ backgroundImage: "url('/src/assets/Fibre_Atkana_Telecom.jpg')" }}
//     >
//       {/* Overlay to darken background and make text pop */}
//       <div className="absolute inset-0 bg-black opacity-50 z-0"></div>

//       <Navigation />

//       <div className="relative z-10 flex-grow flex flex-col justify-center items-center text-center text-white p-4">
//         {/* RESPONSIVE FONT SIZES APPLIED HERE */}
//         <h1 className="font-prompt text-5xl md:text-7xl lg:text-8xl font-extrabold mb-4 leading-tight">
//           IT Support Telecom
//         </h1>

//         <p className="font-mulish text-lg md:text-xl mb-12 max-w-2xl">
//           Services dédiés à l'internet haut débit et aux télécommunications
//         </p>

//         {/* RESPONSIVE BUTTON LAYOUT APPLIED HERE */}
//         <div className="flex flex-col sm:flex-row items-center gap-4">
//           <button className="px-8 py-3 bg-blue-600 text-white rounded-full text-lg font-bold hover:bg-blue-700 transition-colors shadow-lg w-full sm:w-auto">
//             <Link to="/contact">Contact</Link>
//           </button>
//           <button className="px-8 py-3 border-2 border-white text-white rounded-full text-lg font-bold hover:bg-white hover:text-blue-600 transition-colors shadow-lg w-full sm:w-auto">
//             <Link to="/a-propos-de-nous">Qui sommes nous</Link>
//           </button>
//         </div>

//         <div className="absolute bottom-10 animate-bounce">
//           <FaArrowDown className="text-white text-3xl" />
//         </div>
//       </div>
//     </div>
//   );
// };
