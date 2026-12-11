import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";

let database;
function db() {
  if (database) return database;
  const path = resolve(process.env.CATALOG_DB || ".local/catalog.sqlite");
  mkdirSync(dirname(path), { recursive: true });
  database = new DatabaseSync(path);
  database.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS products (
      reference TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      draft TEXT NOT NULL,
      published TEXT,
      revision INTEGER NOT NULL DEFAULT 1
    );
  `);
  return database;
}

export const labels = {
  reference: "Référence",
  name: "Nom du produit",
  family: "Famille",
  formats: "Formats validés",
  materials: "Supports et matériaux",
  finishes: "Finitions",
  notes: "Informations produit autorisées pour le site public",
  summary: "Description",
  applications: "Usages",
  seoTitle: "Titre SEO",
  seoDescription: "Description SEO"
};

export const factFields = ["reference", "name", "family", "formats", "materials", "finishes", "notes"];
export const editorialFields = ["summary", "applications", "seoTitle", "seoDescription"];
export const fields = [...factFields, ...editorialFields];
const limits = { reference: 48, name: 120, family: 100, seoTitle: 85, seoDescription: 180 };
export const maxLength = (field) => limits[field] ?? 1600;

export function getDraft(reference) {
  const row = db().prepare("SELECT * FROM products WHERE reference = ?").get(reference);
  return row && { ...JSON.parse(row.draft), slug: row.slug, revision: row.revision, published: Boolean(row.published) };
}

export function listDrafts() {
  return db().prepare("SELECT reference FROM products ORDER BY rowid DESC").all()
    .map(({ reference }) => getDraft(reference));
}

export function listPublic() {
  return db().prepare("SELECT slug, published FROM products WHERE published IS NOT NULL ORDER BY rowid DESC").all()
    .map((row) => ({ ...JSON.parse(row.published), slug: row.slug }));
}

export function getPublic(slug) {
  const row = db().prepare("SELECT published FROM products WHERE slug = ? AND published IS NOT NULL").get(slug);
  return row && { ...JSON.parse(row.published), slug };
}

export function saveProduct(form, publish) {
  const product = Object.fromEntries(fields.map((field) => [field, String(form.get(field) ?? "").trim()]));
  for (const field of fields) {
    if (product[field].length > maxLength(field)) throw new Error(`Champ trop long : ${labels[field]}.`);
  }
  if (!/^[A-Z0-9][A-Z0-9_-]{0,47}$/i.test(product.reference) || !product.name || !product.family) {
    throw new Error("Renseignez une référence alphanumérique, un nom et une famille.");
  }
  if (publish && (!product.summary || !product.seoTitle || !product.seoDescription || form.get("reviewed") !== "on")) {
    throw new Error("Relisez la fiche et complétez la description, le titre SEO et la description SEO avant publication.");
  }

  const snapshot = JSON.stringify(product);
  const expected = Number(form.get("revision"));
  if (!Number.isSafeInteger(expected) || expected < 0) throw new Error("Révision invalide.");
  if (expected === 0) {
    const root = product.name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
    const slug = `${root || "produit"}-${product.reference.toLowerCase()}`;
    const result = db().prepare("INSERT INTO products(reference, slug, draft, published) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING")
      .run(product.reference, slug, snapshot, publish ? snapshot : null);
    if (!result.changes) throw new Error("Une fiche utilise déjà cette référence.");
  } else {
    const result = db().prepare(`
      UPDATE products SET draft = ?, published = COALESCE(?, published), revision = revision + 1
      WHERE reference = ? AND revision = ?
    `).run(snapshot, publish ? snapshot : null, product.reference, expected);
    if (!result.changes) throw new Error("Cette fiche a changé. Rechargez-la avant d’enregistrer.");
  }
  return getDraft(product.reference);
}
