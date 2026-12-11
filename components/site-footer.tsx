"use client";

import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { FooterBackgroundGradient, TextHoverEffect } from "@/components/ui/hover-footer";

const footerLinks = [
  {
    title: "Parcourir",
    links: [
      { label: "Catalogue", href: "/catalogue" },
      { label: "Ateliers", href: "/#ateliers" },
      { label: "MyHD", href: "/myhd" },
    ],
  },
  {
    title: "Projet",
    links: [
      { label: "Devis", href: "/devis" },
      { label: "Contact", href: "mailto:service@hdnextia.fr" },
      { label: "Présenter mon projet", href: "/devis" },
    ],
  },
];

const contactInfo = [
  {
    icon: <Mail size={18} className="text-[#3ca2fa]" />,
    text: "service@hdnextia.fr",
    href: "mailto:service@hdnextia.fr",
  },
  {
    icon: <Phone size={18} className="text-[#3ca2fa]" />,
    text: "03 21 63 19 19",
    href: "tel:+33321631919",
  },
  {
    icon: <MapPin size={18} className="text-[#3ca2fa]" />,
    text: "France · ateliers partenaires",
  },
];

function FooterLink({ href, label }: { href: string; label: string }) {
  const className = "hover:text-[#3ca2fa] transition-colors";
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {label}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {label}
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-hover-footer relative m-8 h-fit overflow-hidden rounded-3xl bg-[#0F0F11] text-neutral-300">
      <div className="relative z-40 mx-auto max-w-7xl p-8 md:p-14">
        <div className="grid grid-cols-1 gap-12 pb-12 md:grid-cols-2 md:gap-8 lg:grid-cols-4 lg:gap-16">
          <div className="flex flex-col space-y-4">
            <Link href="/" className="flex flex-col items-start gap-3" aria-label="HD Next Print, accueil">
              <img src="/hd-next-print.png" alt="" className="site-hover-footer-logo" />
              <span className="whitespace-nowrap text-3xl font-bold text-white">HD Next Print</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Pilotage des achats d’impression, réseau d’ateliers partenaires et suivi des commandes dans MyHD.
            </p>
            <p className="text-sm leading-relaxed">
              Le bon atelier pour chaque projet, du brief à la livraison.
            </p>
          </div>

          {footerLinks.map((section) => (
            <nav key={section.title} aria-label={section.title}>
              <h4 className="mb-6 text-lg font-semibold text-white">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label} className="relative">
                    <FooterLink href={link.href} label={link.label} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h4 className="mb-6 text-lg font-semibold text-white">Contact</h4>
            <ul className="space-y-4">
              {contactInfo.map((item) => (
                <li key={item.text} className="flex items-center space-x-3">
                  {item.icon}
                  {item.href ? (
                    <a href={item.href} className="transition-colors hover:text-[#3ca2fa]">
                      {item.text}
                    </a>
                  ) : (
                    <span>{item.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="my-8 border-t border-gray-700" />

        <div className="flex flex-col items-center justify-between space-y-4 text-sm md:flex-row md:space-y-0">
          <div className="flex space-x-6 text-gray-400">
            <a
              href="https://fr.linkedin.com/in/gonzague-havet"
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#3ca2fa]"
            >
              <ExternalLink size={20} />
            </a>
            <Link href="/mentions-legales" className="transition-colors hover:text-[#3ca2fa]">
              Mentions légales
            </Link>
          </div>

          <p className="text-center md:text-left">© 2026 HD Next Print. Tous droits réservés.</p>
        </div>
      </div>

      <div className="hidden h-[16rem] -mt-24 mb-2 lg:flex">
        <TextHoverEffect text="HD NEXT PRINT" viewBox="0 0 720 120" className="z-50" />
      </div>

      <FooterBackgroundGradient />
    </footer>
  );
}

export default SiteFooter;
