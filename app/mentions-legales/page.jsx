export const metadata = { title: "Mentions légales" };

export default function LegalNotice() {
  return <article className="wrap section product">
    <h1>Mentions légales</h1>
    <p className="notice">Version de prévisualisation. Les informations de l’éditeur, de la direction de publication et de l’hébergeur restent à confirmer avant mise en ligne.</p>
    <h2>Contact HD Next Print</h2>
    <address>
      <a href="mailto:service@hdnextia.fr">service@hdnextia.fr</a><br />
      <a href="tel:+33321631919">03 21 63 19 19</a>
    </address>
    <h2>Services tiers</h2>
    <p>La dictée vocale, lorsqu’elle est déclenchée, utilise le service du navigateur. La page MyHD indique quand la reformulation via un fournisseur d’IA est disponible.</p>
  </article>;
}
