export const demos = [
  {
    id: "catalogue",
    title: "Découvrir le catalogue MyHD",
    description: "Repérer les familles de supports et préparer les informations à transmettre pour une demande de prix.",
    label: "CAPTURE DU CATALOGUE MYHD",
    scenes: [
      ["Explorez le catalogue", ["Retrouvez les supports d’impression", "par famille de produits."], [0, 0, 1550, 880]],
      ["Repérez un support", ["Signalétique, PLV ou documents", "imprimés : partez de votre besoin."], [0, 160, 1100, 690]],
      ["Préparez votre demande", ["Précisez le support, les quantités", "et la date souhaitée."], [215, 555, 1600, 340]]
    ]
  },
  {
    id: "campagne",
    title: "Préparer une campagne multisite",
    description: "Exemple pédagogique pour harmoniser les supports et recueillir les demandes d’un réseau de magasins.",
    label: "SCÉNARIO ILLUSTRATIF · DONNÉES FICTIVES",
    scenes: [
      ["Un modèle commun", ["Le siège prépare une affiche A2", "pour une campagne de 12 magasins."], ["Affiche A2", "12 magasins", "1 visuel commun"]],
      ["Des besoins par magasin", ["Chaque site précise ses quantités", "et les informations à personnaliser."], ["Lille · 20 affiches", "Lyon · 15 affiches", "Bordeaux · 10 affiches"]],
      ["Validation avant production", ["Le siège relit le bon à tirer et", "confirme les quantités par site."], ["Bon à tirer", "Quantités par magasin", "Dates de livraison"]]
    ]
  }
];
