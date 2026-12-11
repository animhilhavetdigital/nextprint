"use client";

import { ArcGallery, type ArcItem } from "@/components/ui/arc-gallery";

const ITEMS: ArcItem[] = [
  {
    image: "/site/catalogue-ouvert.jpg",
    title: "Catalogue public",
    caption: "Un responsable marketing repère une brochure agrafée et décrit son tirage, ses finitions et son délai dans une demande de prix.",
    href: "/catalogue",
  },
  {
    image: "/site/brochures.jpg",
    title: "Catalogue privé",
    caption: "Une équipe retrouve le PDF validé d’une brochure déjà imprimée, ses caractéristiques et son historique pour préparer un réassort.",
  },
  {
    image: "/site/cartes-visite.jpg",
    title: "Catalogue Web-to-Print",
    caption: "Une agence utilise une carte de visite préconfigurée. Elle modifie le nom et le téléphone dans les champs autorisés, puis transmet la demande.",
  },
  {
    image: "/site/affiche-murale.jpg",
    title: "Affiche de campagne",
    caption: "Une affiche commune prépare la campagne, avec les champs que chaque magasin peut personnaliser.",
  },
  {
    image: "/site/panneau-ville.jpg",
    title: "Panneau urbain",
    caption: "Les supports de campagne suivent les dates, les quantités et les adresses de chaque point de vente.",
  },
  {
    image: "/site/stand-plv.jpg",
    title: "PLV de point de vente",
    caption: "Le siège contrôle le bon à tirer et suit les productions par site, selon les fonctions configurées.",
  },
];

export function MyHDExamplesGallery() {
  return (
    <ArcGallery
      items={ITEMS}
      curve={1}
      split={1}
      parallax={1}
      accent="#f4f7fb"
      ink="rgba(244,247,251,0.74)"
      titleWeight={650}
      captionWeight={450}
      className="myhd-arc"
      releaseAtEnds
      cursor={
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f4f7fb] text-[12px] font-semibold text-[#08182f] shadow-[0_16px_36px_-12px_rgba(0,0,0,0.7)]">
          Voir
        </span>
      }
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 88% 42%, #154777 0%, transparent 58%), radial-gradient(ellipse at 12% 80%, #0b3a78 0%, transparent 46%), #08182f",
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] mx-auto max-w-[74rem] px-5 pt-16 md:px-8 md:pt-20">
        <h2 id="usage-title" className="whitespace-nowrap text-[clamp(1rem,3.2vw,2rem)] text-[#f4f7fb]">
          Trois catalogues selon le besoin
        </h2>
        <p className="mt-3 max-w-[42ch] text-sm text-white/70 md:text-base">
          Faites défiler ou glissez pour parcourir les catalogues et les supports de campagne.
        </p>
      </div>
    </ArcGallery>
  );
}
