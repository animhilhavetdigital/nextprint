"use client";

import { useRef, useState } from "react";
import { structureBrief } from "./assistant-action.js";
import { InteractiveHoverButton } from "../../components/ui/interactive-hover-button";
import { AskBar } from "../../components/ui/ask-bar";

const MODELS = [
  { id: "trame", name: "Trame", detail: "Prépare une trame à compléter" },
  { id: "complet", name: "Complet", detail: "Classe supports, quantités et délai" },
  { id: "court", name: "Court", detail: "Résume le besoin avant la relecture" },
];

function templateFor(id, notes, files) {
  const filesLine = files.length ? files.join(", ") : "";
  if (id === "court") {
    return `Besoin exprimé : ${notes}\n\nÀ préciser : quantités, format, date et lieu de livraison.\nFichiers disponibles : ${filesLine}`;
  }
  if (id === "complet") {
    return `Besoin exprimé : ${notes}\n\nSupports et formats :\nQuantités et variantes :\nPersonnalisation :\nFinition :\nDate et lieu de livraison :\nFichiers disponibles : ${filesLine}`;
  }
  return `Besoin exprimé : ${notes}\n\nQuantité et variantes :\nFormat, support et finition :\nDate et lieu de livraison :\nFichiers disponibles : ${filesLine}`;
}

export function BriefAssistant({ aiEnabled }) {
  const filesRef = useRef([]);
  const [notes, setNotes] = useState("");
  const [brief, setBrief] = useState("");
  const [status, setStatus] = useState("");

  async function respond(prompt, model) {
    const files = filesRef.current;
    const nextNotes = prompt.trim().slice(0, 1800);
    setNotes(nextNotes);
    setBrief("");
    let next = templateFor(model.id, nextNotes, files);
    if (aiEnabled) {
      setStatus("Reformulation en cours…");
      const result = await structureBrief(nextNotes);
      if (result.brief) {
        next = files.length ? `${result.brief}\n\nFichiers joints : ${files.join(", ")}` : result.brief;
        setStatus(result.error || "Proposition IA prête à relire.");
      } else {
        setStatus(result.error || "Trame prête à compléter.");
      }
    } else {
      setStatus("Trame prête à compléter.");
    }
    setBrief(next);
    return next;
  }

  const emailBody = brief || notes.trim();
  return (
    <section className="panel assistant-panel assistant-ask" id="assistant" aria-labelledby="assistant-title">
      <div className="assistant-ask-glow" aria-hidden="true" />
      <h2 id="assistant-title">Décrivez votre projet à l’écrit ou à la voix</h2>
      <p className="assistant-ask-intro">Indiquez les supports, les quantités et la date souhaitée. Vous pourrez relire votre brief avant de contacter l’équipe.</p>
      <AskBar
        className="assistant-ask-bar"
        greeting="Que souhaitez-vous imprimer ?"
        placeholder="Décrivez votre besoin d’impression"
        models={MODELS}
        defaultModel="trame"
        respond={respond}
        onSend={(message) => {
          filesRef.current = message.files ?? [];
          setNotes(message.text);
        }}
        theme="light"
      />
      <div className="assistant-ask-review">
        <p className="media-note">La dictée démarre à votre demande via le service vocal de votre navigateur. Évitez les données confidentielles.</p>
        {aiEnabled && <p className="media-note">L’envoi du brief transmet votre texte au service IA. Évitez les données confidentielles.</p>}
        {!aiEnabled && <p className="media-note">Dans cet aperçu, le brief est préparé à l’aide d’une trame modifiable. La reformulation IA attend l’activation du service.</p>}
        <p role="status">{status}</p>
        {brief && (
          <>
            <label htmlFor="myhd-brief">Brief à relire</label>
            <textarea id="myhd-brief" className="assistant-brief" rows="7" value={brief} maxLength={2400} onChange={(event) => setBrief(event.target.value)} />
          </>
        )}
        {emailBody && (
          <InteractiveHoverButton variant="outline" href={`mailto:service@hdnextia.fr?subject=Brief%20MyHD&body=${encodeURIComponent(emailBody)}`}>
            Ouvrir le brief dans ma messagerie
          </InteractiveHoverButton>
        )}
      </div>
    </section>
  );
}
