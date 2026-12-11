// Scénarios éditoriaux de démonstration. Aucun de ces articles n’est une référence MyHD.
const examples = [
  {
    slug: "exemple-brochure-agrafee",
    name: "Brochure agrafée A4",
    family: "Brochures et catalogues",
    summary: "Une brochure de présentation à distribuer sur un salon ou à remettre après un rendez-vous commercial.",
    formats: "A4 fermé, 16 pages couverture comprise",
    materials: "Intérieur couché mat 135 g/m², couverture 250 g/m²",
    finishes: "Impression quadri recto verso, deux points métal, pelliculage mat sur la couverture",
    applications: "Dossier de présentation d’une gamme, brochure institutionnelle ou guide d’accueil.",
    quoteBrief: "500 brochures A4, 16 pages, couverture 250 g/m². Préciser le format des fichiers et la date de livraison.",
    check: "Vérifier l’ordre des pages, le fond perdu et la présence d’une couverture distincte dans le PDF."
  },
  {
    slug: "exemple-depliant-3-volets",
    name: "Dépliant trois volets",
    family: "Imprimés marketing",
    summary: "Un support compact pour présenter des services, un parcours de visite ou une carte de prestations.",
    formats: "A4 ouvert, environ 99 × 210 mm fermé",
    materials: "Papier couché mat 170 g/m²",
    finishes: "Impression recto verso, deux plis roulés",
    applications: "Office de tourisme, présentation commerciale, plan ou programme remis à l’accueil.",
    quoteBrief: "2 000 dépliants A4 ouverts, trois volets, un visuel recto verso. Préciser le mode de distribution.",
    check: "Confirmer le gabarit de pliage avant la mise en page : le volet rentrant peut être plus étroit."
  },
  {
    slug: "exemple-roll-up",
    name: "Roll-up de salon",
    family: "Signalétique et événementiel",
    summary: "Un visuel vertical transportable à placer derrière un comptoir ou à l’entrée d’un espace de démonstration.",
    formats: "Visuel visible 85 × 200 cm",
    materials: "Bâche intérieure à dos opaque, cassette aluminium",
    finishes: "Impression grand format, mécanisme enrouleur, housse de transport",
    applications: "Salon professionnel, réunion commerciale, lancement de gamme ou espace d’accueil.",
    quoteBrief: "4 roll-ups intérieurs 85 × 200 cm, deux visuels différents. Préciser l’adresse du salon et la date de montage.",
    check: "Vérifier la marge prise par la cassette, la lisibilité à distance et le nombre de visuels."
  },
  {
    slug: "exemple-etui-carton",
    name: "Étui carton pour coffret découverte",
    family: "Packaging",
    summary: "Un étui pliant destiné à présenter un assortiment ou une petite série de produits en point de vente.",
    formats: "Volume d’exemple 120 × 80 × 45 mm",
    materials: "Carton compact 350 g/m²",
    finishes: "Impression extérieure, découpe, rainage et collage",
    applications: "Coffret découverte, lancement de gamme ou emballage promotionnel.",
    quoteBrief: "1 000 étuis pour un produit de 120 × 80 × 45 mm. Joindre les dimensions et le poids du contenu.",
    check: "Faire valider le volume intérieur, la fermeture et le prototype avant le tirage."
  },
  {
    slug: "exemple-etiquette-rouleau",
    name: "Étiquette adhésive en rouleau",
    family: "Étiquettes",
    summary: "Une étiquette adaptée à une pose répétée sur des flacons, des bocaux ou des emballages.",
    formats: "Rectangle 60 × 40 mm, coins arrondis",
    materials: "Film blanc en polypropylène avec adhésif permanent",
    finishes: "Impression quadri, découpe mi-chair, livraison en rouleaux",
    applications: "Habillage de flacons, identification d’une gamme ou marquage d’emballages.",
    quoteBrief: "3 000 étiquettes 60 × 40 mm, trois versions. Préciser si la pose se fait à la main ou à la machine.",
    check: "Confirmer le diamètre du mandrin, le sens d’enroulement et les conditions d’humidité ou de froid."
  },
  {
    slug: "exemple-carte-de-visite",
    name: "Carte de visite avec vernis sélectif",
    family: "Papeterie et supports premium",
    summary: "Une carte professionnelle dont le logo est mis en relief par la finition.",
    formats: "85 × 55 mm",
    materials: "Papier 350 g/m²",
    finishes: "Impression recto verso, pelliculage mat, vernis sélectif au recto",
    applications: "Cartes par collaborateur ou par agence, pour les rendez-vous et événements professionnels.",
    quoteBrief: "200 cartes par personne pour cinq collaborateurs. Joindre un visuel par personne et le fichier de la zone à vernir.",
    check: "Séparer les éléments à vernir dans le fichier et contrôler les coordonnées de chaque carte."
  }
];

export const listExamples = () => process.env.NODE_ENV === "development" ? examples : [];
export const getExample = (slug) => listExamples().find((item) => item.slug === slug);
