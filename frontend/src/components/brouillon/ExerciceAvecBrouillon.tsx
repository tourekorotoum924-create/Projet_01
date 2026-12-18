import { useState, type ReactNode } from "react";
import Brouillon, { type BrouillonProps } from "./Brouillon";
import { useMediaQuery, useRetourFerme } from "./hooks";
import "./ExerciceAvecBrouillon.css";

type Props = {
  questionId: string;
  /** Énoncé en texte : rappelé au-dessus du brouillon sur téléphone et copiable dedans. */
  enonce: string;
  /** La question elle-même : énoncé mis en forme, choix de réponse, bouton Valider… */
  children: ReactNode;
  /** Autres réglages du brouillon (onChange, onJoindre, initial…). */
  brouillon?: Omit<BrouillonProps, "questionId" | "enonce">;
};

/**
 * Ordinateur et tablette en paysage : la question à gauche, le brouillon à droite.
 * Téléphone : la question, puis un bouton qui ouvre le brouillon dans une feuille
 * qui monte du bas, avec l'énoncé rappelé en haut.
 */
export default function ExerciceAvecBrouillon({ questionId, enonce, children, brouillon }: Props) {
  const large = useMediaQuery("(min-width: 900px)");
  const [ouvert, setOuvert] = useState(false);
  const fermer = useRetourFerme(!large && ouvert, () => setOuvert(false));

  if (large) {
    return (
      <div className="exercice exercice--large">
        <div className="exercice__question">{children}</div>
        <aside className="exercice__brouillon">
          <Brouillon questionId={questionId} enonce={enonce} hauteurVisible="calc(100vh - 160px)" {...brouillon} />
        </aside>
      </div>
    );
  }

  return (
    <div className="exercice">
      <div className="exercice__question">{children}</div>
      <button type="button" className="exercice__ouvrir" onClick={() => setOuvert(true)}>
        ✏️ Ouvrir mon brouillon
      </button>

      {ouvert && (
        <div className="exercice__feuille" role="dialog" aria-modal="true" aria-label="Brouillon">
          <div className="exercice__fond" onClick={fermer} />
          <div className="exercice__contenu">
            <div className="exercice__entete">
              <details className="exercice__rappel">
                <summary>Énoncé</summary>
                <div className="exercice__rappel-texte">{enonce}</div>
              </details>
              <button type="button" className="exercice__fermer" onClick={fermer} aria-label="Fermer le brouillon">
                ✕
              </button>
            </div>
            <Brouillon questionId={questionId} enonce={enonce} {...brouillon} />
          </div>
        </div>
      )}
    </div>
  );
}
