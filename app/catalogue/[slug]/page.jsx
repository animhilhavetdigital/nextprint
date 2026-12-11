import { notFound } from "next/navigation";
import { getPublic } from "../../../lib/catalog.js";
import { getExample } from "../../../lib/examples.js";
import { imageForProduct } from "../../../lib/site-images.js";
import { quoteGroups } from "../../../lib/quote-options.js";
import { ProductQuoteSheet } from "../../../components/product-quote-sheet";
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getPublic(slug);
  if (product) return { title: product.seoTitle, description: product.seoDescription };
  const example = getExample(slug);
  return example ? { title: `${example.name} · Exemple`, description: example.summary } : { title: "Fiche introuvable" };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const published = getPublic(slug);
  const example = published ? null : getExample(slug);
  const product = published || example;
  if (!product) notFound();
  return (
    <ProductQuoteSheet
      product={{
        name: product.name,
        family: product.family,
        summary: product.summary || "",
        reference: product.reference || "",
      }}
      image={imageForProduct(product)}
      groups={quoteGroups(product)}
      example={Boolean(example)}
    />
  );
}
