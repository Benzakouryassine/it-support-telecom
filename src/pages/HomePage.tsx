import { FaArrowDown } from "react-icons/fa";
import { Header } from "../components/Header";
import { TopBar } from "../components/TopBar";
import { InfoSection } from "../components/InfoSection";
import { PartnersSection } from "../components/PartnersSection";
import { Link } from "react-router-dom";
import { ServicesSection } from "../components/ServiceSection";
import { Footer } from "../components/Footer";

export const HomePage = () => {
  const handleScroll = () => {
    const infoSection = document.getElementById('info-section');
    if (infoSection) {
      infoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  return (
    <>
      <TopBar />
      <Header size="full">
        <div className="flex flex-col items-center">
          {/* This content will be rendered inside the Header component */}
          <h1 className="font-prompt text-5xl md:text-7xl lg:text-8xl font-extrabold mb-4 leading-tight">
            IT Support Telecom
          </h1>
          <p className="font-mulish text-lg md:text-xl mb-12 max-w-2xl">
            Services dédiés à l'internet haut débit et aux télécommunications
          </p>
          {/* RESPONSIVE BUTTON LAYOUT APPLIED HERE */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-3 font-prompt bg-blue-600 text-white rounded-full text-lg font-semibold   hover:bg-blue-700 transition-colors shadow-lg w-full sm:w-auto text-center"
            >
              Contact
            </Link>

            <Link
              to="/a-propos-de-nous"
              className="px-8 py-3 border-2 font-prompt border-white text-white rounded-full text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors shadow-lg w-full sm:w-auto text-center"
            >
              Qui sommes nous
            </Link>
          </div>
        </div>

        <button onClick={handleScroll} className="animate-bounce" aria-label="Scroll to next section">
          <FaArrowDown className="text-white text-3xl" />
        </button>
      </Header>
      <InfoSection />
      <PartnersSection />
      <ServicesSection />
      <Footer /> 
    </>
  );
};
