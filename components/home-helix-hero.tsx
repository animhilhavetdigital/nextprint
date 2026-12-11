"use client"

import HelixRibbonHero, { type HelixProject } from "@/components/ui/helix-ribbon-hero"

const PROJECTS: HelixProject[] = [
  { src: "/site/tente-salon.jpg", title: "Stand salon" },
  { src: "/site/catalogue-ouvert.jpg", title: "Catalogues" },
  { src: "/site/abribus.jpg", title: "Campagne multisite" },
  { src: "/site/livre-dos-carre.jpg", title: "Livres cousus" },
  { src: "/site/brochures.jpg", title: "Brochures" },
  { src: "/site/affiche-xxl.jpg", title: "Affiches" },
  { src: "/site/coffrets-luxe.jpg", title: "Coffrets" },
  { src: "/site/etiquettes.jpg", title: "Étiquettes" },
  { src: "/site/cartes-visite.jpg", title: "Cartes de visite" },
  { src: "/site/stand-plv.jpg", title: "PLV salon" },
  { src: "/site/etui-suspendu.jpg", title: "Étuis carton" },
  { src: "/site/badges-clip.jpg", title: "Badges" },
]

const LINKS = [
  { label: "Catalogue", href: "/catalogue" },
  { label: "Ateliers", href: "/#ateliers" },
  { label: "MyHD", href: "/myhd" },
  { label: "Contact", href: "mailto:service@hdnextia.fr" },
]

export function HomeHelixHero() {
  return (
    <div style={{ width: "100%" }}>
      <HelixRibbonHero
        greeting="Print,"
        name="Next Print"
        brand="HD Next Print"
        portrait="/site/livres-empiles.jpg"
        portraitAlt="Livres imprimés empilés"
        projects={PROJECTS}
        links={LINKS}
        cta={{ label: "Demander un devis", href: "/devis" }}
        count="( 50+ ateliers )"
        bio="HD Next Print pilote vos achats d’impression : le bon atelier pour chaque projet, la comparaison des solutions de fabrication, et le suivi dans MyHD."
        scrollHint="Défiler"
        background="#08182f"
        foreground="#f4f7fb"
        screens={5}
      />
    </div>
  )
}
