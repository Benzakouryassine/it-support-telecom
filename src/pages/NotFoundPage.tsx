import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { TopBar } from '../components/TopBar';
import { Footer } from '../components/Footer';

export const NotFoundPage = () => {
  return (
    <>
      <TopBar />
      <Header size="banner">
        <h1 className="font-prompt text-5xl md:text-7xl font-extrabold">
          404
        </h1>
        <p className="font-mulish text-xl mt-4">Page Introuvable</p>
      </Header>

      <main className="bg-white py-16 sm:py-24 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-lg text-gray-600 mb-8">
            Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
          </p>
          <Link
            to="/"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-full text-lg font-bold hover:bg-blue-700 transition-colors shadow-lg"
          >
            Retour à l'accueil
          </Link>
        </div>
      </main>
      
      <Footer />
    </>
  );
};