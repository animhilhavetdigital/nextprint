export type StatVisual =
  | { kind: "trend"; values: number[] }
  | { kind: "uptime"; days: number[] }
  | { kind: "distribution"; bins: number[]; max: number; marker: number }
  | { kind: "map"; points: [number, number][] }

export type Stat = {
  label: string
  value: number
  /** Non-numeric headline (e.g. "MyHD") — skips count-up. */
  text?: string
  prefix?: string
  suffix?: string
  decimals?: number
  notation?: "standard" | "compact"
  detail?: string
  context?: string
  href?: string
  visual?: StatVisual
}

export const stats: Stat[] = [
  {
    label: "Ateliers spécialisés",
    value: 50,
    prefix: "+",
    detail: "Comparez les solutions selon le tirage, le support, les finitions et le lieu de livraison.",
  },
  {
    label: "Des ateliers en facturation directe",
    value: 96,
    suffix: " %",
    detail: "Pour les productions concernées, l’atelier sélectionné facture directement votre entreprise.",
  },
  {
    label: "Un espace pour suivre vos projets",
    value: 0,
    text: "MyHD",
    detail: "Centralisez vos demandes de prix, vos fichiers et vos informations de suivi.",
    context: "Découvrir MyHD",
    href: "#myhd",
  },
]
