"use client";

import { MagicText } from "@/components/ui/magic-text";

const STEPS = [
  "L’équipe centrale définit une affiche commune et les champs que chaque magasin peut personnaliser.",
  "Les magasins renseignent leurs dates et leurs quantités. L’automatisation évite de ressaisir les commandes récurrentes.",
  "Le siège contrôle le bon à tirer (BAT) et suit les productions par site, selon les fonctions configurées.",
];

export function MyHDCaseStudy() {
  return (
    <section className="panel example-block myhd-case-study">
      <h2 className="sr-only">Cas type : une campagne dans 12 points de vente</h2>
      <MagicText text="Cas type : une campagne dans 12 points de vente" className="justify-center p-0 text-center" />
      <ol className="process">
        {STEPS.map((step, index) => (
          <li key={step}>
            <MagicText text={`${index + 1}. ${step}`} className="justify-center p-0 text-center" wordClassName="text-2xl" />
          </li>
        ))}
      </ol>
      <MagicText
        className="justify-center p-0 text-center"
        wordClassName="text-2xl"
        text="En démonstration, on peut aussi examiner où l’IA pourrait faire gagner du temps, par exemple pour structurer une demande reçue en texte libre avant sa validation."
      />
    </section>
  );
}
