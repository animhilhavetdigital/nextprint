const shipping = {
  id: "expedition",
  label: "Mode d’expédition",
  kind: "radio",
  options: ["Messagerie", "Express", "Départ d’usine"],
};

const packing = {
  id: "conditionnement",
  label: "Conditionnement",
  kind: "radio",
  options: ["Sous papier kraft", "Sous film", "En tube", "Sur palette"],
};

const orientation = {
  id: "orientation",
  label: "Orientation",
  kind: "radio",
  options: ["Portrait", "Paysage"],
};

const presets = {
  "exemple-brochure-agrafee": [
    { id: "format", label: "Format", kind: "radio", options: ["Brochure agrafée", "Brochure dos carré collé"] },
    { id: "taille", label: "Format fermé", kind: "select", options: ["A4 — 210 × 297 mm", "A5 — 148 × 210 mm", "A6 — 105 × 148 mm"] },
    orientation,
    { id: "pages", label: "Nombre de pages", kind: "select", options: ["8 pages", "12 pages", "16 pages", "24 pages", "32 pages"] },
    {
      id: "support",
      label: "Support et grammage",
      kind: "radio",
      options: [
        "Intérieur couché mat 135 g/m², couverture 250 g/m²",
        "Intérieur couché brillant 150 g/m², couverture 300 g/m²",
        "Papier offset 120 g/m², couverture 250 g/m²",
      ],
    },
    { id: "impression", label: "Impression", kind: "radio", options: ["Quadri recto verso", "Quadri recto"] },
    { id: "finition", label: "Finition", kind: "radio", options: ["Deux points métal, pelliculage mat", "Deux points métal, pelliculage brillant", "Agrafage sans pelliculage"] },
    { id: "conditionnement", label: "Conditionnement", kind: "radio", options: ["Sous film", "En carton", "En liasse"] },
    shipping,
  ],
  "exemple-depliant-3-volets": [
    { id: "format", label: "Format", kind: "radio", options: ["Dépliant trois volets", "Dépliant deux volets"] },
    { id: "taille", label: "Format ouvert", kind: "select", options: ["A4 — 210 × 297 mm", "A5 — 148 × 210 mm", "A3 — 297 × 420 mm"] },
    orientation,
    {
      id: "support",
      label: "Support et grammage",
      kind: "radio",
      options: ["Papier couché mat 170 g/m²", "Papier couché brillant 150 g/m²", "Papier offset 120 g/m²"],
    },
    { id: "impression", label: "Impression", kind: "radio", options: ["Quadri recto verso", "Quadri recto"] },
    { id: "finition", label: "Finition", kind: "radio", options: ["Deux plis roulés", "Pli accordéon", "Pli fenêtre"] },
    { id: "conditionnement", label: "Conditionnement", kind: "radio", options: ["Sous film", "En carton", "En liasse"] },
    shipping,
  ],
  "exemple-roll-up": [
    { id: "format", label: "Format", kind: "radio", options: ["Roll-up intérieur", "Roll-up extérieur"] },
    { id: "taille", label: "Format visible", kind: "select", options: ["85 × 200 cm", "100 × 200 cm", "120 × 200 cm"] },
    { id: "orientation", label: "Orientation", kind: "radio", options: ["Portrait"] },
    {
      id: "support",
      label: "Support et grammage",
      kind: "radio",
      options: ["Bâche intérieure à dos opaque", "Toile textile", "Film polyester"],
    },
    { id: "impression", label: "Impression", kind: "radio", options: ["Impression grand format recto"] },
    { id: "finition", label: "Finition", kind: "radio", options: ["Cassette aluminium et housse", "Cassette aluminium seule", "Structure double face"] },
    { id: "conditionnement", label: "Conditionnement", kind: "radio", options: ["Housse individuelle", "Carton", "Sur palette"] },
    shipping,
  ],
  "exemple-etui-carton": [
    { id: "format", label: "Format", kind: "radio", options: ["Étui pliant", "Étui à fenêtre"] },
    { id: "taille", label: "Dimensions", kind: "select", options: ["120 × 80 × 45 mm", "150 × 100 × 50 mm", "Sur mesure"] },
    { id: "support", label: "Support et grammage", kind: "radio", options: ["Carton compact 350 g/m²", "Carton compact 300 g/m²", "Carton kraft 280 g/m²"] },
    { id: "impression", label: "Impression", kind: "radio", options: ["Impression extérieure", "Impression recto verso"] },
    { id: "finition", label: "Finition", kind: "radio", options: ["Découpe, rainage et collage", "Pelliculage mat", "Pelliculage brillant"] },
    { id: "conditionnement", label: "Conditionnement", kind: "radio", options: ["À plat", "Monté", "En carton"] },
    shipping,
  ],
  "exemple-etiquette-rouleau": [
    { id: "format", label: "Format", kind: "radio", options: ["Étiquette en rouleau", "Étiquette en planche"] },
    { id: "taille", label: "Dimensions", kind: "select", options: ["Rectangle 60 × 40 mm, coins arrondis", "Rectangle 50 × 30 mm", "Ronde 40 mm"] },
    {
      id: "support",
      label: "Support et grammage",
      kind: "radio",
      options: ["Film blanc polypropylène, adhésif permanent", "Papier couché blanc, adhésif permanent", "Film transparent"],
    },
    { id: "impression", label: "Impression", kind: "radio", options: ["Quadri", "Quadri et blanc de soutien"] },
    { id: "finition", label: "Finition", kind: "radio", options: ["Découpe mi-chair", "Pelliculage mat", "Vernis brillant"] },
    { id: "conditionnement", label: "Conditionnement", kind: "radio", options: ["Rouleaux", "Planches", "Carton"] },
    shipping,
  ],
  "exemple-carte-de-visite": [
    { id: "format", label: "Format", kind: "radio", options: ["Carte de visite standard", "Carte de visite carrée"] },
    { id: "taille", label: "Dimensions", kind: "select", options: ["85 × 55 mm", "90 × 50 mm", "55 × 55 mm"] },
    orientation,
    { id: "support", label: "Support et grammage", kind: "radio", options: ["Papier 350 g/m²", "Papier 400 g/m²", "Papier recyclé 300 g/m²"] },
    { id: "impression", label: "Impression", kind: "radio", options: ["Quadri recto verso", "Quadri recto"] },
    { id: "finition", label: "Finition", kind: "radio", options: ["Pelliculage mat et vernis sélectif", "Pelliculage mat", "Vernis sélectif seul"] },
    { id: "conditionnement", label: "Conditionnement", kind: "radio", options: ["Par 100", "Par 250", "En boîte"] },
    shipping,
  ],
};

function afficheGroups() {
  return [
    { id: "format", label: "Format", kind: "radio", options: ["Affiche petit format / Poster", "Format mobilier urbain"] },
    {
      id: "taille",
      label: "Petit format (en cm)",
      kind: "select",
      options: [
        "Poster — 30 × 42 cm (équivalent A3)",
        "Poster — 42 × 59,4 cm (équivalent A2)",
        "Affiche — 60 × 80 cm",
        "Affiche — 80 × 120 cm",
      ],
    },
    orientation,
    {
      id: "support",
      label: "Support et grammage",
      kind: "radio",
      options: [
        "Papier dos bleu — 120 g/m²",
        "Papier couché brillant — 135 g/m²",
        "Papier couché mat — 150 g/m²",
        "Support rétroéclairable (backlit) — 150 g/m²",
        "Papier couché mat — 170 g/m²",
      ],
    },
    { id: "impression", label: "Impression", kind: "radio", options: ["Quadrichromie recto seul"] },
    packing,
    shipping,
  ];
}

function splitChoices(value) {
  return String(value || "")
    .split(/\n|;/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function genericGroups(product) {
  const formats = splitChoices(product.formats);
  const materials = splitChoices(product.materials);
  const finishes = splitChoices(product.finishes);
  return [
    {
      id: "format",
      label: "Format",
      kind: "radio",
      options: formats.length ? formats : [product.name || "Format à préciser"],
    },
    orientation,
    {
      id: "support",
      label: "Support et grammage",
      kind: "radio",
      options: materials.length ? materials : ["Support à confirmer"],
    },
    {
      id: "impression",
      label: "Impression",
      kind: "radio",
      options: finishes.length ? finishes : ["Impression à confirmer"],
    },
    packing,
    shipping,
  ];
}

export function quoteGroups(product) {
  if (product?.slug && presets[product.slug]) return presets[product.slug];
  const key = `${product?.name || ""} ${product?.family || ""} ${product?.slug || ""}`.toLowerCase();
  if (key.includes("affiche") || key.includes("poster")) return afficheGroups();
  if (key.includes("brochure")) return presets["exemple-brochure-agrafee"];
  if (key.includes("dépliant") || key.includes("depliant")) return presets["exemple-depliant-3-volets"];
  if (key.includes("roll")) return presets["exemple-roll-up"];
  if (key.includes("étui") || key.includes("etui") || key.includes("packaging")) return presets["exemple-etui-carton"];
  if (key.includes("étiquette") || key.includes("etiquette")) return presets["exemple-etiquette-rouleau"];
  if (key.includes("carte")) return presets["exemple-carte-de-visite"];
  return genericGroups(product || {});
}
