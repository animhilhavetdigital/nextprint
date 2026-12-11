"use client";

import FlowArt, { FlowSection } from "@/components/ui/story-scroll";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

const Rule = ({ light = false }: { light?: boolean }) => (
  <hr
    className={`my-[2vw] border-none border-t ${light ? "border-white/50" : "border-black/55"}`}
  />
);

export function HomeNetworkStory() {
  return (
    <div id="ateliers" className="network-story scroll-mt-20">
      <FlowArt aria-label="Notre réseau industriel">
        <FlowSection
          aria-label="Notre réseau industriel"
          style={{ backgroundColor: "#08182f", color: "#fff" }}
        >
          <p className="text-xs font-bold tracking-[0.2em] text-[#97e9ff] uppercase">
            01 — Notre réseau industriel
          </p>
          <Rule light />
          <div>
            <h2
              id="network-title"
              className="text-[clamp(2.75rem,10vw,9rem)] leading-[0.88] font-bold tracking-tight uppercase"
            >
              Des ateliers
              <br />
              qui font
              <br />
              vivre
              <br />
              l’impression
            </h2>
          </div>
          <Rule light />
          <p className="mt-auto max-w-[52ch] text-[clamp(1rem,2.2vw,1.75rem)] leading-relaxed text-[#d7e5ef]">
            Nous nous appuyons sur les compétences et les moyens de production des ateliers
            partenaires. En orientant les commandes vers les fabricants adaptés et en simplifiant
            les échanges avec MyHD, nous voulons aider l’industrie graphique française à rester
            compétitive à l’ère du numérique.
          </p>
        </FlowSection>

        <FlowSection
          aria-label="Compétences complémentaires"
          style={{ backgroundColor: "#005bea", color: "#fff" }}
        >
          <p className="text-xs font-bold tracking-[0.2em] uppercase opacity-90">
            02 — Compétences
          </p>
          <Rule light />
          <div>
            <h2 className="text-[clamp(2.75rem,10vw,9rem)] leading-[0.88] font-bold tracking-tight uppercase">
              Le bon
              <br />
              savoir-
              <br />
              faire
            </h2>
          </div>
          <Rule light />
          <p className="max-w-[50ch] text-[clamp(1rem,2.2vw,1.75rem)] leading-relaxed">
            Un catalogue en série, des étiquettes en rouleau et une signalétique de magasin demandent
            des équipements différents.
          </p>
          <Rule light />
          <div className="flex flex-wrap gap-[3vw]">
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold tracking-wider uppercase">Série & documents</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-80">
                Brochures, dépliants et supports catalogue pilotés selon le tirage et les finitions.
              </p>
            </div>
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold tracking-wider uppercase">Étiquettes</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-80">
                Rouleaux, matières et modes de pose adaptés à chaque produit.
              </p>
            </div>
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold tracking-wider uppercase">Signalétique & PLV</p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed opacity-80">
                Affiches, roll-ups et habillage magasin pour les campagnes terrain.
              </p>
            </div>
          </div>
        </FlowSection>

        <FlowSection
          aria-label="Réseau réparti"
          style={{ backgroundColor: "#F4F7FB", color: "#08182f" }}
        >
          <p className="text-xs font-bold tracking-[0.2em] text-[#005bea] uppercase">
            03 — Territoire
          </p>
          <Rule />
          <div>
            <h2 className="text-[clamp(2.75rem,10vw,9rem)] leading-[0.88] font-bold tracking-tight uppercase">
              Un réseau
              <br />
              réparti
            </h2>
          </div>
          <Rule />
          <p className="max-w-[50ch] text-[clamp(1rem,2.2vw,1.75rem)] leading-relaxed text-[#486078]">
            Pour une campagne livrée sur plusieurs sites, nous tenons compte de l’implantation des
            ateliers, de leurs capacités et de la logistique pour proposer une fabrication adaptée.
          </p>
          <Rule />
          <div className="flex flex-wrap gap-[3vw]">
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold tracking-wider text-[#005bea] uppercase">
                Capacités
              </p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[#486078]">
                Matching atelier / support selon volumes, délais et contraintes techniques.
              </p>
            </div>
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold tracking-wider text-[#005bea] uppercase">
                Logistique
              </p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[#486078]">
                Livraisons multisites coordonnées avec les adresses et calendriers de campagne.
              </p>
            </div>
            <div className="min-w-[180px] flex-1">
              <p className="mb-2 text-sm font-bold tracking-wider text-[#005bea] uppercase">
                Proximité
              </p>
              <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[#486078]">
                Un tissu industriel ancré dans les territoires pour rester réactif.
              </p>
            </div>
          </div>
        </FlowSection>

        <FlowSection
          aria-label="Échanges simplifiés par MyHD"
          style={{ backgroundColor: "#ffffff", color: "#08182f" }}
        >
          <p className="text-xs font-bold tracking-[0.2em] text-[#005bea] uppercase">
            04 — MyHD
          </p>
          <Rule />
          <div>
            <h2 className="text-[clamp(2.75rem,10vw,9rem)] leading-[0.88] font-bold tracking-tight uppercase">
              Échanges
              <br />
              simplifiés
            </h2>
          </div>
          <Rule />
          <p className="max-w-[50ch] text-[clamp(1rem,2.2vw,1.75rem)] leading-relaxed text-[#486078]">
            Le brief, les fichiers et les informations de suivi sont regroupés dans un même espace,
            ce qui facilite les échanges entre acheteurs, équipes de pilotage et ateliers.
          </p>
          <Rule />
          <div className="mt-auto flex flex-wrap items-center gap-3">
            <InteractiveHoverButton href="/myhd#demonstrations" variant="solid">
              Voir MyHD en action
            </InteractiveHoverButton>
            <InteractiveHoverButton href="/catalogue" variant="outline">
              Voir le catalogue
            </InteractiveHoverButton>
          </div>
        </FlowSection>
      </FlowArt>
    </div>
  );
}

export default HomeNetworkStory;
