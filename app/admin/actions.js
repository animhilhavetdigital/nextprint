"use server";

import { redirect } from "next/navigation";
import { hasEditorAccess, signIn } from "../../lib/access.js";
import { fields, saveProduct, maxLength } from "../../lib/catalog.js";
import { generateCopy } from "../../lib/content.js";

export async function login(previous, form) {
  if (!(await signIn(String(form.get("password") || "")))) {
    return { message: "Accès refusé. Vérifiez le mot de passe ou la configuration de l’espace éditorial." };
  }
  redirect("/admin");
}

export async function edit(previous, form) {
  if (!(await hasEditorAccess())) return { message: "Session expirée ou accès refusé." };
  const intent = form.get("intent");
  const values = Object.fromEntries(fields.map((field) => [field, String(form.get(field) ?? "").trim()]));
  const formVersion = (previous.formVersion ?? 0) + 1;
  let product;
  try {
    if (!["save", "generate", "publish"].includes(intent)) throw new Error("Action inconnue.");
    if (intent === "generate") {
      if (!values.name || !values.family || fields.some((field) => values[field].length > maxLength(field))) {
        throw new Error("Renseignez le nom, la famille et les caractéristiques disponibles.");
      }
      const editorial = await generateCopy(values);
      return { values: { ...values, ...editorial }, formVersion, message: "Brouillon IA prêt à relire. Enregistrez-le pour le conserver." };
    }
    product = saveProduct(form, intent === "publish");
  } catch (error) {
    return { values, formVersion, message: error.message };
  }
  redirect(`/admin?reference=${encodeURIComponent(product.reference)}&etat=${intent === "publish" ? "publie" : "enregistre"}`);
}
