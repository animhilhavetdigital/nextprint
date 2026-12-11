"use client";

import { CtaCard } from "@/components/ui/call-to-action-cta";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

export function SiteCta() {
  return (
    <section className="site-cta bg-white px-3 py-10 md:px-5 md:py-14" aria-labelledby="site-cta-title">
      <div className="mx-auto w-full">
        <CtaCard
          className="min-h-[22rem] border-white/10 md:min-h-[26rem]"
          title="Passez du brief à la production"
          description="Parcourez les supports, présentez votre projet ou ouvrez MyHD pour suivre catalogue, campagnes et fabrications."
          buttonText="Présenter mon projet"
          actions={
            <div className="flex w-full flex-col gap-3">
              <InteractiveHoverButton href="/catalogue" variant="solid" block>
                Voir les supports du catalogue
              </InteractiveHoverButton>
              <InteractiveHoverButton href="/devis" variant="inverse" block>
                Présenter mon projet
              </InteractiveHoverButton>
              <InteractiveHoverButton href="/myhd#demonstrations" variant="inverse" block>
                Voir MyHD en action
              </InteractiveHoverButton>
            </div>
          }
        />
      </div>
    </section>
  );
}

export default SiteCta;
