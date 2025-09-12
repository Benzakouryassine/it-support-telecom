import {
  FaMapMarkedAlt,
  FaClipboardList,
  FaBroadcastTower,
  FaClipboardCheck,
  FaDraftingCompass,
  FaHandshake,
  FaStamp,
  FaNetworkWired,
  FaSatelliteDish
} from "react-icons/fa";

const services = [
  {
    icon: <FaMapMarkedAlt />,
    title: "Street Survey",
    subtitle: "Étude de terrain",
    description:
      "Nous étudions les caractéristiques du terrain sur le domaine public, le type de façade des maisons et nous tenons compte des bâtiments et monuments protégés. Lors de cette première étape, nos agents de terrain prennent des photos des rues, des façades de maisons, bâtiments, monuments, … . Le résultat de ces observations permettra de définir le mode optimal de déploiement du réseau de fibre optique.",
  },
  {
    icon: <FaClipboardList />,
    title: "Site Survey",
    subtitle: "Étude technique préparatoire du réseau",
    description:
      "Pour les immeubles à appartements, en accord avec les co-propriétaires, les syndics ou gestionnaires de bâtiments concernés, nous réalisons une étude technique du bâtiment pour l’installation de l’infrastructure nécessaire qui permettra de connecter les résidents à la fibre. Un rapport est alors établi et envoyé au syndic ou co-propriétaire pour accord.",
  },
  {
    icon: <FaHandshake />,
    title: "Négociations",
    subtitle: "", // You can add an optional subtitle here
    description:
      "Nos experts négociateurs gèrent les accords écrits avec les propriétaires, les syndics, les entreprises, les sociétés d’habitations, les différentes autorités, afin de valider la proposition technique réalisée lors de l’étude préliminaire.", // Add your description
  },
  {
    icon: <FaClipboardCheck />,
    title: "Project Management",
    subtitle: "",
    description:
      "Notre équipe de project management monitorera votre projet afin de vous adresser un « dashboard » en tenant compte des facteurs temps, ressources, coût et délivrables, tout en veillant à établir une communication efficace et structurée.",
  },
  {
    icon: <FaStamp />,
    title: "Autorisation Powalco/ Osiris",
    subtitle: "Demande et octroi de permis",
    description:
      "Sans permis, pas de travaux de voirie ! Fort de nos connaissances C’est pourquoi nous travaillons en étroite collaboration avec les autorités de tutelles, afin de bénéficier des autorisations « chantiers ».",
  },
  {
    icon: <FaDraftingCompass />,
    title: "Design",
    subtitle: "",
    description:
      "Il s’agit de la conception du réseau. Les designers utilisent les rapports des études de terrain pour dessiner le tracé du futur réseau.",
  },
  {
    icon: <FaBroadcastTower />,
    title: "Pole Survey",
    subtitle: "",
    description:
      "Le Pole Survey est une inspection des poteaux pour évaluer leur capacité à supporter des équipements de télécommunications tels que les antennes et les câbles.",
  },
  {
    icon: <FaNetworkWired />,
    title: "Services de réseau fixe",
    subtitle: "",
    description: "Notre expertise couvre l'ensemble du cycle de vie des réseaux fixes. Nous gérons la construction, la maintenance et le déploiement de connexions domestiques performantes, tant en fibre optique qu'en technologies traditionnelles, tout en assurant une fiabilité maximale grâce à un support préventif et correctif 24/7."
  },
  {
    icon: <FaSatelliteDish />,
    title: "Services de réseau mobile",
    subtitle: "",
    description: "En tant que partenaire expérimenté des technologies 4G, 5G, radio et micro-ondes, nous offrons une gestion de projet de bout en bout. De la conception initiale et l'obtention des permis jusqu'à la maintenance, nous assurons un temps de fonctionnement et une performance réseau optimaux."
  }
];

export const ServicesSection = () => {
  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <p className="text-sm font-bold text-cyan-500 tracking-widest uppercase">
            Telecom
          </p>
          <h2 className="text-5xl font-bold font-prompt text-gray-800 mt-2">
            Nos services
          </h2>
          <p className="text-gray-600 font-mulish font-semibold  mt-4 max-w-3xl">
            IT Support Telecom propose une gamme de services spécialisés, dont le
            street survey, le site survey, le TSA et le Pole Survey et bien
            d'autres encore.
          </p>
        </div>

        {/* Responsive Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
          {services.map((service, index) => (
            <div key={index} className="flex gap-6">
              <div className="text-cyan-500 text-3xl mt-1">{service.icon}</div>
              <div>
                <h2 className="text-xl font-bold font-prompt text-gray-800">
                  {service.title}
                </h2>
                {service.subtitle && (
                  <p className="text-gray-700 font-medium font-prompt italic mt-1">
                    {service.subtitle}
                  </p>
                )}
                <p className="text-gray-600 mt-2 font-opensans">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
