/* ============================================================
   content/memoria.js — los problemas agrupados por jugada

   (Se completa en la etapa de la memoria.) Misma forma que en
   integracion-i3: HERRAMIENTAS (las columnas del mapa), METODO, GRUPOS
   (mantra, cómo reconocerlo, imagen, esqueleto, fórmulas con «cuándo»,
   cadena, trampas, parentesco, items) y GOLES (la tarjeta de cada
   problema: tener, jugada, gol, ojo y las herramientas que usa).

   Un problema se nombra 'ej:<id>' (ejercicio) o 'sim:<id>' (problema de
   simulacro).
   ============================================================ */

export const HERRAMIENTAS = [];
export const METODO = [];
export const GRUPOS = [];
export const GOLES = {};
export const PARENTESCOS = [];

export function grupo(id) {
  return GRUPOS.find(g => g.id === id) || null;
}

/** El grupo en el que está un problema ('ej:a9-1', 'sim:sim-1-p2'), o null. */
export function grupoDe(ref) {
  return GRUPOS.find(g => g.items.indexOf(ref) !== -1) || null;
}

export function herramienta(id) {
  return HERRAMIENTAS.find(h => h.id === id) || null;
}
