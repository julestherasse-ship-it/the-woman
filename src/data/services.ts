export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const services: Service[] = [
  {
    id: "head-spa",
    title: "Head Spa",
    description:
      "Une immersion sensorielle pour le cuir chevelu. Détente profonde, soin expert et lâcher-prise absolu.",
    image: "/images/head-spa.jpg",
  },
  {
    id: "soins-visage",
    title: "Soins du visage",
    description:
      "Des rituels sur mesure pour révéler l'éclat naturel de votre peau, en profondeur et en douceur.",
    image: "/images/soins-visage.jpg",
  },
  {
    id: "anti-age",
    title: "Soins anti-âge",
    description:
      "Des protocoles ciblés pour préserver la jeunesse de la peau avec élégance et résultats visibles.",
    image: "/images/gallery-01.jpg",
  },
  {
    id: "technologies",
    title: "Technologies esthétiques",
    description:
      "Laser, Aquapeel, microneedling — l'innovation au service de votre beauté, en toute sécurité.",
    image: "/images/technologies.jpg",
  },
  {
    id: "coiffure",
    title: "Coiffure",
    description:
      "Balayage, ombré, colorimétrie sur mesure. Plus de 25 ans d'expertise reconnue bien au-delà de Mons.",
    image: "/images/coiffure.jpg",
  },
  {
    id: "regard",
    title: "Beauté du regard",
    description:
      "Cils, sourcils, regard sublimé. Des finitions précises pour un effet naturel et sophistiqué.",
    image: "/images/gallery-02.jpg",
  },
  {
    id: "ongles",
    title: "Ongles",
    description:
      "Manucure et pédicure spa dans un cadre raffiné. Des mains et des pieds dignes d'une maison de luxe.",
    image: "/images/gallery-03.jpg",
  },
  {
    id: "maquillage",
    title: "Maquillage",
    description:
      "Mise en beauté événementielle ou relooking complet pour révéler votre personnalité avec finesse.",
    image: "/images/gallery-04.jpg",
  },
  {
    id: "bien-etre",
    title: "Bien-être",
    description:
      "Un espace dédié à la détente totale. Hammam, infrarouge, hydrojet — votre parenthèse bien-être.",
    image: "/images/gallery-05.jpg",
  },
];
