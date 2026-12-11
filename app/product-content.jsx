import { labels } from "../lib/catalog.js";
import { imageForProduct } from "../lib/site-images.js";

export function ProductContent({ product }) {
  const image = imageForProduct(product);
  return <>
    <p className="eyebrow">{product.family}</p><h1>{product.name}</h1>
    {product.summary && <p className="lead">{product.summary}</p>}
    <figure className="product-visual light">
      <img className="product-photo" src={image.src} alt={image.alt} width={1200} height={675} />
      <figcaption>{product.name}</figcaption>
    </figure>
    <dl className="panel specs">
      {["reference", "formats", "materials", "finishes"].filter((field) => product[field]).map((field) =>
        <div key={field}><dt>{labels[field]}</dt><dd>{product[field]}</dd></div>)}
    </dl>
    {product.applications && <><h2>Usages</h2><p>{product.applications}</p></>}
  </>;
}
