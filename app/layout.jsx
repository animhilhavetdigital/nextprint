import { SiteNavbar } from "@/components/site-navbar";
import { SiteCta } from "@/components/site-cta";
import { SiteFooter } from "@/components/site-footer";
import "./styles.css";
import "./selected-work.css";

export const metadata = {
  title: { default: "HD Next Print — Print Management et Web-to-Print", template: "%s | HD Next Print" },
  description: "Pilotage des achats d’impression, réseau industriel et plateforme MyHD.",
  robots: { index: false, follow: false }
};

export default function Layout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link href="https://cdn.jsdelivr.net/npm/@fontsource/uncut-sans@5.2.5/400.css" rel="stylesheet" />
        <link href="https://cdn.jsdelivr.net/npm/@fontsource/uncut-sans@5.2.5/500.css" rel="stylesheet" />
        <link href="https://cdn.jsdelivr.net/npm/@fontsource/uncut-sans@5.2.5/600.css" rel="stylesheet" />
        <script
          type="importmap"
          dangerouslySetInnerHTML={{
            __html: '{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js"}}',
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){var h=document.documentElement,still=matchMedia("(prefers-reduced-motion: reduce)").matches;try{var s=localStorage.getItem("vr-motion");if(s!==null)still=s!=="1";}catch(e){}h.classList.add("js");if(still)h.classList.add("still");var dark=false;try{dark=localStorage.getItem("vr-theme")==="dark";}catch(e){}if(dark)h.classList.add("dark");})();',
          }}
        />
      </head>
      <body>
      <a className="skip" href="#main">Aller au contenu</a>
      <SiteNavbar />
      <main id="main">{children}</main>
      <SiteCta />
      <SiteFooter />
    </body></html>
  );
}
