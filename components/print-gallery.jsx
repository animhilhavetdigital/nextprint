import { printGallery } from "../lib/site-images.js";

export function PrintGallery({ title = "Supports d’impression", intro = "Exemples de supports produits pour le catalogue, les campagnes et les lancements de gamme." }) {
  return (
    <section className="print-gallery-section" aria-labelledby="print-gallery-title">
      <p className="eyebrow">Gamme imprimée</p>
      <h2 id="print-gallery-title">{title}</h2>
      <p className="lead">{intro}</p>
      <div className="print-gallery">
        {printGallery.map((item) => (
          <figure key={item.src}>
            <img src={item.src} alt={item.alt} width={800} height={800} loading="lazy" />
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
