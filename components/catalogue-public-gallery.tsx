"use client";

import { useMemo, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { VektorLabGallery, type ExperimentItem } from "@/components/ui/image-gallery";

type CatalogueProduct = {
  slug: string;
  name: string;
  family?: string;
  summary?: string;
  image: string;
  alt?: string;
};

function shortLabel(name: string) {
  return name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toUpperCase()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.slice(0, 4))
    .join(" ");
}

export function CataloguePublicGallery({
  products,
  headerMark,
}: {
  products: CatalogueProduct[];
  headerMark?: ReactNode;
}) {
  const router = useRouter();
  const experiments = useMemo<ExperimentItem[]>(
    () =>
      products.map((product) => ({
        id: product.slug,
        label: shortLabel(product.name),
        title: product.name,
        description: product.summary || product.family || product.name,
        image: product.image,
        href: `/catalogue/${product.slug}`,
      })),
    [products],
  );

  if (experiments.length === 0) return null;

  return (
    <VektorLabGallery
      experiments={experiments}
      brandName="HD NEXT"
      studioCode="HDNP"
      copyrightText="©2026"
      initialPalette="BLUE"
      headerMark={headerMark}
      onOpen={(item) => {
        if (item.href) router.push(item.href);
      }}
    />
  );
}
