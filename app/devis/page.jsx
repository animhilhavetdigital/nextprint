import { getPublic } from "../../lib/catalog.js";
import { getExample } from "../../lib/examples.js";
import { InteractiveHoverButton } from "../../components/ui/interactive-hover-button";
export const dynamic = "force-dynamic";
export const metadata = { title: "Demander un devis ou une démonstration" };

export default async function Quote({ searchParams }) {
  const query = await searchParams;
  const product = typeof query.produit === "string" ? getPublic(query.produit) : null;
  const example = !product && typeof query.produit === "string" ? getExample(query.produit) : null;
  const demo = query.type === "demo";
  const subject = demo ? "Démonstration MyHD" : product ? `Devis ${product.name} — ${product.reference}`
    : example ? `Devis — ${example.name}` : "Demande de devis HD Next Print";
  const details = demo ? ["Nombre de sites ou d’utilisateurs :", "Supports à gérer :", "Étapes à automatiser :"]
    : ["Quantité et nombre de versions :", "Format, support et finition :", "Date et lieu de livraison :", "Fichiers disponibles :"];
  const body = [
    "Bonjour,", "",
    ...(product ? [`Produit : ${product.name} (${product.reference})`] : []),
    ...(example ? [`Configuration de départ à adapter : ${example.quoteBrief}`, ""] : []),
    "Entreprise :", "Contact :", ...details, ""
  ].join("\n");
  return <section className="wrap section product">
    <p className="eyebrow">Parlons de votre projet</p>
    <h1>{demo ? "Demander une démonstration MyHD" : "Demander un devis"}</h1>
    {product && <p className="lead">{product.name} · Réf. {product.reference}</p>}
    {example && <p className="lead">Projet inspiré de l’exemple « {example.name} »</p>}
    <p>Présentez votre besoin à notre équipe. Le bouton ouvre votre messagerie avec les informations du projet.</p>
    <section className="panel">
      <h2>{example ? "Configuration de départ" : demo ? "Exemple de besoin à présenter" : "Exemple de brief d’impression"}</h2>
      <p>{example?.quoteBrief || (demo
        ? "Notre réseau compte 12 points de vente. Nous voulons donner accès à un catalogue commun, personnaliser les coordonnées par magasin et faire valider les commandes par le siège."
        : "Nous souhaitons 500 brochures A4 de 16 pages et deux roll-ups 85 × 200 cm. Les PDF sont prêts. La livraison est prévue à Lille une semaine avant le salon.")}</p>
      <p>{demo ? "Précisez les utilisateurs concernés, les validations et les commandes récurrentes." : "Indiquez les quantités, les variantes, les finitions et le délai souhaité. Vous pourrez joindre vos fichiers dans votre messagerie."}</p>
    </section>
    <InteractiveHoverButton href={`mailto:service@hdnextia.fr?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}>Continuer par e-mail</InteractiveHoverButton>
    <p><a href="tel:+33321631919">03 21 63 19 19</a></p>
  </section>;
}
