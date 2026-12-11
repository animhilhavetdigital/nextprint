import Link from "next/link";
import { hasEditorAccess } from "../../lib/access.js";
import { getDraft, listDrafts, labels, maxLength, editorialFields, factFields } from "../../lib/catalog.js";
import { aiConfigured } from "../../lib/content.js";
import { LoginForm, ProductForm } from "./forms.jsx";
import { InteractiveHoverButton } from "../../components/ui/interactive-hover-button";
export const dynamic = "force-dynamic";
export const metadata = { title: "Administration du catalogue" };

const multiline = ["formats", "materials", "finishes", "notes", "summary", "applications"];
const descriptors = (fields) => fields.map((field) => ({
  field, label: labels[field], limit: maxLength(field), multiline: multiline.includes(field)
}));

export default async function Admin({ searchParams }) {
  if (!(await hasEditorAccess())) return <section className="wrap section product"><h1>Administration du catalogue</h1><LoginForm /></section>;
  const query = await searchParams;
  const product = typeof query.reference === "string" ? getDraft(query.reference) : null;
  return <section className="wrap section">
    <p className="eyebrow">Espace éditorial</p><h1>Administration du catalogue</h1>
    <div className="actions"><InteractiveHoverButton href="/admin" variant="outline">Nouvelle fiche</InteractiveHoverButton><Link href="/catalogue">Voir le catalogue public</Link></div>
    <div className="admin-grid">
      <aside className="panel">
        <h2>Fiches</h2>
        <ul>{listDrafts().map((item) => <li key={item.reference}>
          <Link href={`/admin?reference=${encodeURIComponent(item.reference)}`}>{item.name}</Link>
          <small>{item.published ? "Une version est publiée" : "Brouillon"}</small>
        </li>)}</ul>
      </aside>
      <div>
        <h2>{product?.name || "Nouvelle fiche produit"}</h2>
        {!product && <details className="panel example-block">
          <summary>Voir un exemple de saisie</summary>
          <p><strong>Référence de démonstration.</strong> EX-BROCHURE-A4</p>
          <p><strong>Nom et famille.</strong> Brochure agrafée A4 · Brochures et catalogues</p>
          <p><strong>Format, support et finition.</strong> A4 fermé, 16 pages, intérieur couché mat 135 g/m² et couverture 250 g/m², agrafage deux points.</p>
          <p><strong>Description.</strong> Brochure de présentation pour accompagner un rendez-vous commercial ou distribuer sur un salon.</p>
          <p><strong>Titre SEO.</strong> Brochure agrafée A4 | Communication imprimée</p>
          <p>Pour publier une fiche réelle, confirmez la référence et les caractéristiques à partir de votre catalogue.</p>
        </details>}
        {query.etat === "publie" && product?.published && <p className="notice" role="status">Fiche publiée. <Link href={`/catalogue/${product.slug}`}>Ouvrir la fiche publique</Link></p>}
        {query.etat === "enregistre" && product && <p className="notice" role="status">Brouillon enregistré.</p>}
        {product && <div className="actions"><Link href={`/admin/apercu/${encodeURIComponent(product.reference)}`}>Prévisualiser le brouillon enregistré</Link></div>}
        <ProductForm key={`${product?.reference || "new"}:${product?.revision || 0}`} product={product || {}}
          facts={descriptors(factFields)} editorial={descriptors(editorialFields)} aiEnabled={aiConfigured()} />
      </div>
    </div>
  </section>;
}
