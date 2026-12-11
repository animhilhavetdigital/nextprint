"use client";

import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { ScatterList, type ScatterItem } from "@/components/ui/scatter-list";

type Props = {
  onHome?: boolean;
};

export function HomeMyHDScatter({ onHome = false }: Props) {
  const destination = onHome ? "/myhd" : "";

  const items: ScatterItem[] = [
    {
      title: "Catalogue MyHD",
      note: "Familles de supports et demandes de prix.",
      href: `${destination}#demonstrations`,
    },
    {
      title: "Campagne multisite",
      note: "Un modèle commun, des quantités par magasin.",
      href: `${destination}#demonstrations`,
    },
    {
      title: "Devis & brief",
      note: "Décrivez le besoin à l’écrit ou à la voix.",
      href: "/devis",
    },
    {
      title: "Réassort rapide",
      note: "Retrouvez le fichier de la dernière commande.",
      href: `${destination}#demonstrations`,
    },
    {
      title: "Suivi production",
      note: "Du bon à tirer jusqu’à la livraison.",
      href: `${destination}#demonstrations`,
    },
    {
      title: "Compte entreprise",
      note: "Accès sécurisé pour vos équipes achats.",
      href: `${destination}#compte-entreprise`,
    },
    {
      title: "Signalétique & PLV",
      note: "Affiches, roll-ups, habillage de magasin.",
      href: "/catalogue",
    },
    {
      title: "Documents imprimés",
      note: "Brochures, dépliants, cartes de visite.",
      href: "/catalogue",
    },
    {
      title: "Packaging",
      note: "Étuis, étiquettes et séries validées.",
      href: "/catalogue",
    },
  ];

  return (
    <section
      id={onHome ? "myhd" : undefined}
      aria-labelledby="myhd-intro-title"
      className="myhd-scatter relative isolate scroll-mt-20 overflow-hidden text-white"
    >
      <ScatterList
        items={items}
        duration={1}
        stretch={1}
        blur={1}
        aberration={1}
        toggle={false}
        className="!h-[min(100svh,860px)]"
      >
        <div className="pointer-events-none absolute inset-x-0 top-[max(5.5rem,4vh)] z-20 flex flex-col items-center px-5 text-center">
          <h2
            id="myhd-intro-title"
            className="max-w-[36rem] text-[clamp(1.35rem,3.2vw,2.35rem)] leading-[1.15] font-semibold tracking-tight text-white text-balance"
          >
            MyHD · Votre espace Web-to-Print
          </h2>
          <p className="mt-2 text-sm text-white/55 sm:text-[15px]">
            Faites défiler pour redistribuer.
          </p>
          <div className="pointer-events-auto mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <InteractiveHoverButton
              href={`${destination}#demonstrations`}
              variant="solid"
              onClick={(e) => e.stopPropagation()}
            >
              Voir MyHD en action
            </InteractiveHoverButton>
            <InteractiveHoverButton
              href={`${destination}#compte-entreprise`}
              variant="inverse"
              onClick={(e) => e.stopPropagation()}
            >
              Créer un compte entreprise
            </InteractiveHoverButton>
          </div>
        </div>
      </ScatterList>
    </section>
  );
}

export default HomeMyHDScatter;
