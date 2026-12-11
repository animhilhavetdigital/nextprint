"use client";

import { useEffect } from "react";

const LENIS_SRC = "https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js";

function itemsFor(onHome) {
  const destination = onHome ? "/myhd" : "";
  return [
    {
      name: "Catalogue MyHD",
      note: "Familles de supports et demandes de prix.",
      href: `${destination}#demonstrations`,
      role: "Catalogue",
      roles: "catalogue",
      cta: "Voir MyHD en action",
      image: "/myhd/catalogue.jpg",
    },
    {
      name: "Campagne multisite",
      note: "Un modèle commun, des quantités par magasin.",
      href: `${destination}#demonstrations`,
      role: "Campagne",
      roles: "campagne",
      cta: "Voir MyHD en action",
      image: "/myhd/campagne.jpg",
    },
    {
      name: "Devis & brief",
      note: "Décrivez le besoin à l’écrit ou à la voix.",
      href: "/devis",
      role: "Suivi",
      roles: "suivi",
      cta: "Préparer un devis",
      image: "/site/carnet-commande.jpg",
    },
    {
      name: "Réassort rapide",
      note: "Retrouvez le fichier de la dernière commande.",
      href: `${destination}#demonstrations`,
      role: "Suivi",
      roles: "suivi",
      cta: "Voir MyHD en action",
      image: "/site/carnet-commande-bleu.jpg",
    },
    {
      name: "Suivi production",
      note: "Du bon à tirer jusqu’à la livraison.",
      href: `${destination}#demonstrations`,
      role: "Suivi",
      roles: "suivi",
      cta: "Voir MyHD en action",
      image: "/site/pile-cartes.jpg",
    },
    {
      name: "Compte entreprise",
      note: "Accès sécurisé pour vos équipes achats.",
      href: `${destination}#compte-entreprise`,
      role: "Compte",
      roles: "compte",
      cta: "Créer un compte entreprise",
      image: "/site/badges.jpg",
    },
    {
      name: "Signalétique & PLV",
      note: "Affiches, roll-ups, habillage de magasin.",
      href: "/catalogue",
      role: "Catalogue",
      roles: "catalogue",
      cta: "Voir le catalogue",
      image: "/site/stand-plv.jpg",
    },
    {
      name: "Documents imprimés",
      note: "Brochures, dépliants, cartes de visite.",
      href: "/catalogue",
      role: "Catalogue",
      roles: "catalogue",
      cta: "Voir le catalogue",
      image: "/site/brochures.jpg",
    },
    {
      name: "Packaging",
      note: "Étuis, étiquettes et séries validées.",
      href: "/catalogue",
      role: "Catalogue",
      roles: "catalogue",
      cta: "Voir le catalogue",
      image: "/site/boite-papillon.jpg",
    },
  ];
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const found = document.querySelector(`script[src="${src}"]`);
    if (found) {
      if (found.dataset.loaded === "1" || window.Lenis) resolve();
      else found.addEventListener("load", () => resolve(), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.onload = () => {
      script.dataset.loaded = "1";
      resolve();
    };
    script.onerror = reject;
    document.body.appendChild(script);
  });
}

function startLenis() {
  const root = document.documentElement;
  const motion = !root.classList.contains("still");
  if (window.vrLenis || !window.Lenis || !motion) return;
  const lenis = new window.Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  window.vrLenis = lenis;
  root.classList.add("lenis");
  const raf = (t) => {
    if (window.vrLenis !== lenis) return;
    lenis.raf(t);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}

function bindFilters(work) {
  if (work.dataset.filters === "1") return;
  work.dataset.filters = "1";
  const btns = Array.from(work.querySelectorAll(".w-filter"));
  const cards = Array.from(work.querySelectorAll(".w-card"));
  const live = work.querySelector("#wLive");
  const tot = work.querySelector("#wTot");
  if (!btns.length) return;
  btns.forEach((b) => {
    const r = b.dataset.role;
    const n = r === "all" ? cards.length : cards.filter((c) => c.dataset.roles.split(" ").indexOf(r) > -1).length;
    const count = b.querySelector("b");
    if (count) count.textContent = n;
  });
  btns.forEach((b) => {
    b.addEventListener("click", () => {
      const r = b.dataset.role;
      const shown = [];
      btns.forEach((x) => { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      cards.forEach((c) => {
        const on = r === "all" || c.dataset.roles.split(" ").indexOf(r) > -1;
        c.hidden = !on;
        if (on) shown.push(c.dataset.name || "");
      });
      if (tot) tot.textContent = String(shown.length).padStart(2, "0");
      if (live) live.textContent = "Affichage de " + shown.length + (shown.length === 1 ? " élément : " : " éléments : ") + shown.filter(Boolean).join(", ") + ".";
      document.dispatchEvent(new CustomEvent("vr:workfilter"));
    });
  });
}

function bindRoll(work) {
  work.querySelectorAll("[data-roll]").forEach((a) => {
    if (a.dataset.rolled === "1") return;
    a.dataset.rolled = "1";
    const text = a.textContent;
    a.textContent = "";
    const sr = document.createElement("span");
    sr.className = "sr-only";
    sr.textContent = text;
    a.appendChild(sr);
    const r = document.createElement("span");
    r.className = "roll";
    r.setAttribute("aria-hidden", "true");
    for (let i = 0; i < text.length; i++) {
      const c = document.createElement("span");
      c.className = "ch";
      c.style.setProperty("--i", i);
      c.textContent = text[i];
      r.appendChild(c);
    }
    a.appendChild(r);
  });
}

function loadWorkModule() {
  if (typeof window.vrBootWork === "function") {
    window.vrBootWork();
    return;
  }
  if (document.querySelector("script[data-selected-work]")) return;
  const mod = document.createElement("script");
  mod.type = "module";
  mod.src = "/selected/work.js";
  mod.dataset.selectedWork = "1";
  document.body.appendChild(mod);
}

export function SelectedWork({ onHome = false }) {
  const items = itemsFor(onHome);
  const destination = onHome ? "/myhd" : "";
  const total = String(items.length).padStart(2, "0");

  useEffect(() => {
    const root = document.documentElement;
    let still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      const stored = localStorage.getItem("vr-motion");
      if (stored !== null) still = stored !== "1";
    } catch (e) {}
    root.classList.add("js");
    if (still) root.classList.add("still");

    const work = document.getElementById("work");
    if (work) {
      bindRoll(work);
      bindFilters(work);
    }

    loadScript(LENIS_SRC).then(startLenis).catch(() => {});
    loadWorkModule();

    const timer = setTimeout(() => {
      const section = document.getElementById("work");
      if (section && !section.dataset.ready) section.classList.add("static");
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="work" id="work" aria-label="MyHD · Votre espace Web-to-Print">
      <span id="myhd" className="sr-only">MyHD · Votre espace Web-to-Print</span>
      <div className="w-stage">
        <canvas className="w-gl" id="workGl" aria-hidden="true"></canvas>
        <div className="w-top">
          <p className="label">MyHD · Votre espace Web-to-Print</p>
          <p className="w-count" aria-hidden="true"><span id="wNum">01</span> / <span id="wTot">{total}</span></p>
          <p className="sr-only" id="wLive" aria-live="polite"></p>
        </div>
        <div className="w-copy">
          <h3 className="w-title" id="wTitle">{items[0].name}</h3>
          <p className="w-meta" id="wMeta"></p>
          <p className="w-line" id="wLine"></p>
          <a className="w-cta" href={items[0].href} id="wCta">{items[0].cta} <i aria-hidden="true">→</i></a>
        </div>
        <a aria-label={"Ouvrir " + items[0].name} className="w-frame" data-cursor="small" draggable="false" href={items[0].href} id="wFrame"></a>
        <p className="w-hint" aria-hidden="true">Passez sur l’image pour animer l’eau</p>
        <ol className="w-index" id="wIndex" aria-label="Parcours MyHD">
          {items.map((item, i) => (
            <li key={item.name}><button type="button"><small>{String(i + 1).padStart(2, "0")}</small><span>{item.name}</span></button></li>
          ))}
        </ol>
      </div>
      <div className="w-list">
        <div className="w-list-head">
          <h2 id="workTitle">MyHD · Votre espace Web-to-Print</h2>
          <p>Catalogue, campagnes, devis, réassort, suivi de production et compte entreprise, avec la signalétique, les documents imprimés et le packaging.</p>
          <p className="w-list-actions">
            <a className="w-link" href={`${destination}#demonstrations`}>Voir MyHD en action <i aria-hidden="true">→</i></a>
            <a className="w-link" href={`${destination}#compte-entreprise`}>Créer un compte entreprise <i aria-hidden="true">→</i></a>
          </p>
          <div className="w-filters" role="group" aria-label="Afficher les éléments par thème">
            <button type="button" className="w-filter" data-role="all" aria-pressed="true">Tous <b>{items.length}</b></button>
            <button type="button" className="w-filter" data-role="catalogue" aria-pressed="false">Catalogue <b>4</b></button>
            <button type="button" className="w-filter" data-role="campagne" aria-pressed="false">Campagne <b>1</b></button>
            <button type="button" className="w-filter" data-role="suivi" aria-pressed="false">Suivi <b>3</b></button>
            <button type="button" className="w-filter" data-role="compte" aria-pressed="false">Compte <b>1</b></button>
          </div>
        </div>
        {items.map((item, i) => {
          const num = String(i + 1).padStart(2, "0");
          const id = "w" + (i + 1);
          return (
            <article key={item.name} className="w-card" aria-labelledby={id} data-roles={item.roles} data-name={item.name}>
              <a className="w-head" href={item.href} id={id}><small>{num}</small><span data-roll="">{item.name}</span><span className="w-role">{item.role}</span></a>
              <a aria-hidden="true" className="w-media" href={item.href} tabIndex={-1}><img src={item.image} alt="" loading="lazy" draggable="false" /></a>
              <div className="w-info">
                <p className="w-desc">{item.note}</p>
                <a className="w-link" href={item.href}>{item.cta} <i aria-hidden="true">→</i></a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
