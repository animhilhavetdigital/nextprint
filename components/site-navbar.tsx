"use client";

import { LiquidGlassNavbar } from "@/components/ui/liquid-glass-navbar";

const ITEMS = [
  { label: "Catalogue", href: "/catalogue" },
  { label: "Ateliers", href: "/#ateliers" },
  { label: "MyHD", href: "/myhd" },
];

export function SiteNavbar() {
  return (
    <LiquidGlassNavbar
      logo={
        <img
          className="!h-8 !w-auto max-w-[min(180px,42vw)]"
          src="/hd-next-print.png"
          width={3048}
          height={692}
          alt="HD Next Print"
          draggable={false}
        />
      }
      items={ITEMS}
      secondaryCta={{ label: "Contact", href: "mailto:service@hdnextia.fr" }}
      cta={{ label: "Devis", href: "/devis" }}
    />
  );
}
