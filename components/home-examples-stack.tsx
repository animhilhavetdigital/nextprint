"use client";

import { ServicesStack, type Service } from "@/components/ui/services-stack";

const PROJECTS: Service[] = [
  {
    id: "growth",
    title: "Préparer un salon",
    text: "500 brochures A4, quatre roll-ups et des cartes de visite par commercial. Le brief précise la date du salon, les fichiers disponibles et l’adresse de livraison.",
    capabilities: [
      "Brief & quantités",
      "Brochures A4",
      "Roll-ups",
      "Cartes de visite",
      "Fichiers prêts",
      "Livraison site",
    ],
    bg: "/site/tente-salon.jpg",
  },
  {
    id: "technology",
    title: "Équiper un réseau de magasins",
    text: "Préparer une affiche commune et des dépliants personnalisés par magasin. Le réseau valide un modèle, puis chaque point de vente précise ses quantités et son adresse.",
    capabilities: [
      "Modèle commun",
      "Personnalisation",
      "Quantités par site",
      "Validation siège",
      "Adresses magasin",
      "Campagne multisite",
    ],
    bg: "/site/abribus.jpg",
  },
  {
    id: "legal",
    title: "Lancer une gamme",
    text: "Chiffrer un étui carton et trois déclinaisons d’étiquettes. Les dimensions, le mode de pose et le prototype sont validés avant de lancer les séries.",
    capabilities: [
      "Étui carton",
      "Étiquettes",
      "Dimensions",
      "Mode de pose",
      "Prototype",
      "Séries validées",
    ],
    bg: "/site/etiquettes.jpg",
  },
];

export function HomeExamplesStack() {
  return (
    <div className="examples-stack bg-[#08182f]">
      <ServicesStack
        services={PROJECTS}
        eyebrow="Exemples de projets · Du brief à la production"
        className="examples-stack-panel"
      />
    </div>
  );
}

export default HomeExamplesStack;
