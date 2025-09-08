import { Header } from '../components/Header';
import { TopBar } from '../components/TopBar';
import { Footer } from '../components/Footer';

// Data array is now simplified (no image properties)
const aboutData = [
  {
    title: 'Notre Mission',
    text: (
      <>
        IT Support Telecom se spécialise dans l’acquisition, la conception, la construction et la gestion de programmes pour tous vos projets de fibre optique. Grâce à la connaissance et à l’expérience acquises dans divers projets de fibre optique (FTTH, FTTB, FFTZ) en Belgique.
      </>
    ),
  },
  {
    title: 'Notre Ambition',
    text: (
      <>
        Chez IT Support Telecom, notre vision dépasse les frontières. Nous visons une <span className="text-cyan-600 font-semibold">expansion géographique</span> et des <span className="text-cyan-600 font-semibold">partenariats stratégiques</span> pour assurer une croissance durable. Nous étendons notre présence pour toucher de nouveaux marchés tout en collaborant avec d’autres acteurs pour renforcer notre expertise.
      </>
    ),
  },
  {
    title: 'Nos Valeurs',
    text: (
      <>
        Chez IT Support Telecom, l’intégrité guide nos actions, avec <span className="text-cyan-600 font-semibold">honnêteté, transparence et éthique</span>. Nous innovons constamment pour repousser les <span className="text-cyan-600 font-semibold">limites de la technologie</span> et offrir des solutions novatrices. La satisfaction client est notre priorité, avec un service personnalisé qui dépasse les attentes. Nous assumons notre responsabilité sociale en soutenant des initiatives positives dans nos communautés.
      </>
    ),
  }
];

export const AboutPage = () => {
  return (
    <>
      <TopBar />
      <Header size="banner">
        <h1 className="font-prompt text-5xl md:text-7xl font-extrabold">
          À Propos De Nous
        </h1>
      </Header>

      {/* UPDATED: Main content is now a clean, single-column layout */}
      <main className="bg-white py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* This container adds vertical space between each section */}
          <div className="space-y-16">
            {aboutData.map((section, index) => (
              <div key={index}>
                <h2 className="text-4xl font-bold font-prompt text-gray-800">
                  {section.title}
                </h2>
                <p className="mt-4 text-lg text-gray-600 font-opensans leading-relaxed">
                  {section.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
};