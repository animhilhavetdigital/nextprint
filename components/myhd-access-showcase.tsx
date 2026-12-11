"use client";

import { Building2, LogIn, Presentation } from "lucide-react";
import {
  FeatureConstellationShowcase,
  type FeatureShowcaseItem,
} from "@/components/ui/feature-constellation-showcase";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

const ITEMS: FeatureShowcaseItem[] = [
  {
    id: "compte-entreprise",
    title: "Compte entreprise",
    description:
      "Le compte entreprise est obligatoire. Une fois votre compte créé, connectez-vous pour accéder à votre espace MyHD.",
    stageColor: "#005bea",
    trailTint: [184, 218, 255],
    constellation: "blueprint",
    vortexTurn: 0.62,
    card: {
      title: "Compte entreprise",
      subtitle: "Accès obligatoire",
      metric: "MyHD",
      iconBg: "#08182f",
      icon: <Building2 className="h-[18px] w-[18px] text-white" strokeWidth={2} />,
      cardWidth: 334,
      cardHeight: 72,
      externalBadge: {
        label: "Créer le compte",
        position: "top-center",
        accentColor: "#005bea",
      },
    },
  },
  {
    id: "connexion",
    title: "Connexion",
    description:
      "Une fois votre compte créé, connectez-vous pour accéder à votre espace MyHD. L’inscription et la connexion se font sur la plateforme MyHD.",
    stageColor: "#0d4f9a",
    trailTint: [178, 230, 255],
    constellation: "network",
    vortexTurn: -0.58,
    card: {
      title: "Espace MyHD",
      subtitle: "Connexion entreprise",
      metric: "Accès",
      metricHighlighted: true,
      iconBg: "#005bea",
      icon: <LogIn className="h-[18px] w-[18px] text-white" strokeWidth={2} />,
      cardWidth: 320,
      cardHeight: 70,
      externalBadge: {
        label: "Compte déjà créé",
        position: "top-right",
        accentColor: "#005bea",
      },
    },
  },
  {
    id: "demonstration",
    title: "Démonstration",
    description:
      "Demandez une démonstration pour découvrir le parcours, du catalogue jusqu’au suivi des commandes.",
    stageColor: "#147a8a",
    trailTint: [186, 244, 236],
    constellation: "chronometer",
    vortexTurn: 0.68,
    card: {
      title: "Démonstration",
      subtitle: "Parcours accompagné",
      metric: "MyHD",
      iconBg: "#08182f",
      icon: <Presentation className="h-[18px] w-[18px] text-white" strokeWidth={2} />,
      progress: 72,
      progressLabelLeft: "Catalogue, campagne, suivi",
      progressLabelRight: "Démo",
      cardWidth: 334,
      cardHeight: 118,
    },
  },
];

export function MyHDAccessShowcase({
  signupUrl,
  loginUrl,
}: {
  signupUrl: string;
  loginUrl: string;
}) {
  return (
    <section
      className="myhd-access wrap section"
      id="compte-entreprise"
      aria-labelledby="account-title"
    >
      <FeatureConstellationShowcase
        headingId="account-title"
        heading={
          <>
            <span className="mb-3 block text-[0.9rem] font-extrabold tracking-[0.06em] text-[#0056bd]">
              Accès à MyHD
            </span>
            Créez d’abord votre
            <br />
            compte entreprise.
          </>
        }
        items={ITEMS}
        autoPlay
        autoPlayInterval={4200}
        footer={
          <div>
            <div className="actions">
              <InteractiveHoverButton href={signupUrl}>Créer mon compte entreprise</InteractiveHoverButton>
              <InteractiveHoverButton href={loginUrl} variant="outline">J’ai déjà un compte entreprise</InteractiveHoverButton>
              <InteractiveHoverButton href="/devis?type=demo" variant="outline">Demander une démonstration</InteractiveHoverButton>
            </div>
            <p className="media-note">L’inscription et la connexion se font sur la plateforme MyHD.</p>
          </div>
        }
      />
    </section>
  );
}
