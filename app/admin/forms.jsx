"use client";

import { useActionState } from "react";
import { edit, login } from "./actions.js";
import { InteractiveHoverButton } from "../../components/ui/interactive-hover-button";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return <form action={action} className="panel editor">
    <label>Mot de passe<input name="password" type="password" required autoComplete="current-password" /></label>
    <InteractiveHoverButton type="submit" disabled={pending}>Se connecter</InteractiveHoverButton>
    {state.message && <p role="status">{state.message}</p>}
  </form>;
}

export function ProductForm({ product, facts, editorial, aiEnabled }) {
  const [state, action, pending] = useActionState(edit, {});
  const values = state.values || product;
  const renderField = ({ field, label, limit, multiline }) => (
    <label key={field}>{label}
      {multiline ? <textarea name={field} maxLength={limit} defaultValue={values[field] || ""} rows={3} /> :
        <input name={field} maxLength={limit} defaultValue={values[field] || ""}
          required={["name", "family", "reference"].includes(field)} readOnly={field === "reference" && Boolean(product.reference)} />}
    </label>
  );
  return <form action={action} className="editor">
    <input type="hidden" name="revision" value={product.revision || 0} />
    <div key={state.formVersion ?? 0} className="editor-grid">
      <fieldset className="panel"><legend>Données produit</legend>{facts.map(renderField)}</fieldset>
      <fieldset className="panel"><legend>Contenu public</legend>{editorial.map(renderField)}
        <label className="check"><input type="checkbox" name="reviewed" /> J’ai relu la fiche et vérifié ses informations.</label>
      </fieldset>
    </div>
    {state.message && <p className="notice" role="status">{state.message}</p>}
    {!aiEnabled && <p className="notice">Génération IA en attente de configuration. La rédaction manuelle est disponible.</p>}
    <div className="actions">
      <InteractiveHoverButton type="submit" variant="outline" name="intent" value="generate" disabled={pending || !aiEnabled}>Générer un brouillon IA</InteractiveHoverButton>
      <InteractiveHoverButton type="submit" variant="outline" name="intent" value="save" disabled={pending}>Enregistrer le brouillon</InteractiveHoverButton>
      <InteractiveHoverButton type="submit" name="intent" value="publish" disabled={pending}>Publier la fiche</InteractiveHoverButton>
    </div>
  </form>;
}
