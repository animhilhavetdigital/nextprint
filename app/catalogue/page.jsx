import Link from "next/link";
import { listPublic } from "../../lib/catalog.js";
import { listExamples } from "../../lib/examples.js";
import { imageForProduct } from "../../lib/site-images.js";
import { InteractiveHoverButton } from "../../components/ui/interactive-hover-button";
import { CataloguePublicGallery } from "../../components/catalogue-public-gallery";
export const dynamic = "force-dynamic";
export const metadata = { title: "Catalogue public d’impression" };

function withImages(products) {
  return products.map((product) => {
    const image = imageForProduct(product);
    return {
      slug: product.slug,
      name: product.name,
      family: product.family || "",
      summary: product.summary || "",
      image: image.src,
      alt: image.alt,
    };
  });
}

export default function Catalogue() {
  const products = listPublic();
  const examples = listExamples();
  const galleryProducts = withImages([...products, ...examples]);
  const intro = (
    <>
      <h1>Vos supports d’impression</h1>
      <p className="lead">Préparez vos demandes d’impression à partir de caractéristiques concrètes : formats, supports, finitions et quantités.</p>
    </>
  );
  return (
    <section className="catalogue-public">
      {galleryProducts.length === 0 && <div className="wrap catalogue-public-intro">{intro}</div>}
      {galleryProducts.length > 0 && <CataloguePublicGallery products={galleryProducts} headerMark={intro} />}
      {!products.length && !examples.length && (
        <div className="wrap section">
          <div className="panel">
            <h2>Les premières fiches sont en préparation.</h2>
            <p>Pour un besoin d’impression, transmettez votre projet à notre équipe.</p>
            <InteractiveHoverButton href="/devis">Demander un devis</InteractiveHoverButton>
          </div>
        </div>
      )}
      <p className="sr-only">
        <Link href="/devis">Demander un devis</Link>
      </p>
    </section>
  );
}
