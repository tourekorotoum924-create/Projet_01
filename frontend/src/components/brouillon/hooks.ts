import { useCallback, useEffect, useRef, useState } from "react";

/* Panneaux plein écran (brouillon, feuille du bas) : le bouton « retour » d'Android
 * doit fermer le panneau au lieu de quitter la page. On empile les panneaux ouverts
 * et chaque « retour » ferme le dernier. */
const pileOuverts: Array<() => void> = [];
let ecouteInstallee = false;

function surRetour() {
  const fermer = pileOuverts.pop();
  fermer?.();
}

export function useRetourFerme(ouvert: boolean, fermer: () => void) {
  const fermerRef = useRef(fermer);
  fermerRef.current = fermer;
  const entreeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!ouvert) return;
    const entree = () => fermerRef.current();
    entreeRef.current = entree;
    pileOuverts.push(entree);
    window.history.pushState({ siraPanneau: pileOuverts.length }, "");
    if (!ecouteInstallee) {
      window.addEventListener("popstate", surRetour);
      ecouteInstallee = true;
    }
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      const i = pileOuverts.indexOf(entree);
      if (i >= 0) pileOuverts.splice(i, 1);
      entreeRef.current = null;
      document.body.style.overflow = overflow;
    };
  }, [ouvert]);

  // Fermer avec un bouton : on revient en arrière dans l'historique, ce qui ferme le panneau.
  return useCallback(() => {
    const entree = entreeRef.current;
    if (entree && pileOuverts[pileOuverts.length - 1] === entree) window.history.back();
    else fermerRef.current();
  }, []);
}

export function useMediaQuery(requete: string) {
  const lire = () => typeof window !== "undefined" && window.matchMedia(requete).matches;
  const [correspond, setCorrespond] = useState(lire);
  useEffect(() => {
    const mq = window.matchMedia(requete);
    const maj = () => setCorrespond(mq.matches);
    maj();
    mq.addEventListener("change", maj);
    return () => mq.removeEventListener("change", maj);
  }, [requete]);
  return correspond;
}
