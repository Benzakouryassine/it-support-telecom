import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { TopBar } from "../components/TopBar";

export const ContactPage = () => {
  return (
    <div>
      <TopBar />

      <Header size="banner">
        {/* You can still pass a title to the banner */}
        <h1 className="font-prompt text-5xl md:text-7xl font-extrabold">
          Contact
        </h1>
      </Header>
      <main className="bg-white py-16 sm:py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Section Header */}
          <div className="mb-12">
            <p className="text-sm font-bold text-cyan-600 tracking-widest uppercase">
              Contact Info
            </p>
            <h2 className="text-5xl font-bold font-prompt text-gray-800 mt-2">
              Contactez nous
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Pour une réponse dans les plus brefs délais, n'hésitez pas à nous
              contacter via les coordonnées ci-dessous.
            </p>
          </div>

          {/* Contact Details (Responsive Row) */}
          <div className="flex flex-col sm:flex-row justify-center items-start gap-8 sm:gap-12 mb-16 text-left">
            <div className="flex items-center gap-4 mx-auto sm:mx-0">
              <FaPhoneAlt className="text-cyan-600 text-2xl" />
              <div>
                <h3 className="font-bold text-gray-800">Téléphone</h3>
                <p className="text-gray-600">+32 479 75 06 25</p>
              </div>
            </div>
            <div className="flex items-center gap-4 mx-auto sm:mx-0">
              <FaEnvelope className="text-cyan-600 text-2xl" />
              <div>
                <h3 className="font-bold text-gray-800">Email</h3>
                <p className="text-gray-600">info@itsupporttelecom.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4 mx-auto sm:mx-0">
              <FaMapMarkerAlt className="text-cyan-600 text-2xl" />
              <div>
                <h3 className="font-bold text-gray-800">Adresse</h3>
                <p className="text-gray-600">Avenue Louise 367, Bruxelles</p>
              </div>
            </div>
          </div>

          {/* Interactive Google Map */}
          <div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2520.201739328229!2d4.364377877028014!3d50.82512807166567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c3c4f7b822d56d%3A0x873d276b6d05f318!2sAv.%20Louise%20367%2C%201050%20Bruxelles!5e0!3m2!1sfr!2sbe!4v1725546522851!5m2!1sfr!2sbe"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-lg shadow-sm"
            ></iframe>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

// <div className="bg-gray-50 p-8 rounded-lg shadow-sm">
//               <form>
//                 <div className="space-y-6">
//                   <div>
//                     <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
//                     <input type="text" id="name" name="name" className="block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500" />
//                   </div>
//                   <div>
//                     <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
//                     <input type="email" id="email" name="email" className="block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500" />
//                   </div>
//                   <div>
//                     <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
//                     <textarea id="message" name="message" rows={5} className="block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-cyan-500 focus:border-cyan-500"></textarea>
//                   </div>
//                   <div>
//                     <button type="submit" className="w-full px-8 py-3 bg-blue-600 text-white rounded-full text-lg font-bold hover:bg-blue-700 transition-colors shadow-lg">
//                       Envoyer le message
//                     </button>
//                   </div>
//                 </div>
//               </form>
//             </div>
