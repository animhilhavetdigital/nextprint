import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { hasEditorAccess } from "../../../../lib/access.js";
import { getDraft } from "../../../../lib/catalog.js";
import { ProductContent } from "../../../product-content.jsx";

export const dynamic = "force-dynamic";
export const metadata = { title: "Aperçu du brouillon" };

export default async function DraftPreview({ params }) {
  if (!(await hasEditorAccess())) redirect("/admin");
  const { reference } = await params;
  const product = getDraft(reference);
  if (!product) notFound();
  return <article className="wrap section product">
    <Link href={`/admin?reference=${encodeURIComponent(reference)}`}>Retour au brouillon</Link>
    <p className="notice">Aperçu éditorial du brouillon enregistré</p>
    <ProductContent product={product} />
    <section className="panel example-block"><h2>Aperçu des métadonnées</h2>
      <p><strong>Titre SEO.</strong> {product.seoTitle || "À compléter"}</p>
      <p><strong>Description SEO.</strong> {product.seoDescription || "À compléter"}</p>
    </section>
  </article>;
}
