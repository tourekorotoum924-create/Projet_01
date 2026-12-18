import katex from "katex";
import "katex/dist/katex.min.css";
import { versLatex } from "../clavier-maths";

const cache = new Map<string, string>();

/** HTML KaTeX d'une écriture d'élève (mis en cache : les formules sont réaffichées à chaque déplacement). */
export function htmlFormule(source: string): string {
  let html = cache.get(source);
  if (html === undefined) {
    html = katex.renderToString(versLatex(source) || "\\square", {
      throwOnError: false,
      strict: "ignore",
      maxExpand: 100,
      maxSize: 10,
    });
    if (cache.size > 500) cache.clear();
    cache.set(source, html);
  }
  return html;
}

/** Taille affichée d'une formule pour une taille de police donnée (en unités de la page). */
export function mesurerFormule(source: string, taille: number): { largeur: number; hauteur: number } {
  if (typeof document === "undefined") return { largeur: source.length * taille * 0.6, hauteur: taille * 1.4 };
  const boite = document.createElement("div");
  boite.className = "brouillon__formule";
  boite.style.cssText = `position:absolute;left:-10000px;top:0;visibility:hidden;font-size:${taille}px`;
  boite.innerHTML = htmlFormule(source);
  document.body.appendChild(boite);
  const r = boite.getBoundingClientRect();
  boite.remove();
  return { largeur: Math.max(8, Math.ceil(r.width)), hauteur: Math.max(8, Math.ceil(r.height)) };
}
