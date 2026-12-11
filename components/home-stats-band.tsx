"use client";

import StatsBand, { type Stat } from "@/components/ui/stats-band";

const HD_STATS: Stat[] = [
  {
    label: "Ateliers spécialisés",
    value: 50,
    prefix: "Plus de ",
    detail:
      "Comparez les solutions selon le tirage, le support, les finitions et le lieu de livraison.",
  },
  {
    label: "Des ateliers en facturation directe",
    value: 96,
    suffix: " %",
    detail:
      "Pour les productions concernées, l’atelier sélectionné facture directement votre entreprise.",
  },
  {
    label: "Un espace pour suivre vos projets",
    value: 0,
    text: "MyHD",
    detail:
      "Centralisez vos demandes de prix, vos fichiers et vos informations de suivi.",
    context: "Découvrir MyHD",
    href: "#work",
  },
];

export function HomeStatsBand() {
  return <StatsBand layout="divided" stats={HD_STATS} locale="fr-FR" />;
}
