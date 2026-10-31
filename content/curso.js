/* ============================================================
   content/curso.js — el curso, la prueba y los documentos

   La fecha de la prueba va en partes (año, mes, día) y se lee como fecha
   LOCAL: `new Date('2026-11-10')` sería medianoche UTC, que en Chile es
   todavía el 9 de noviembre, y la cuenta regresiva se adelantaría un día.
   ============================================================ */

const r = String.raw;

export const CURSO = {
  sigla: 'MAT2854/255I',
  nombre: 'Análisis Funcional',
  semestre: '2026-2',
  profesor: 'Roberto Cominetti',
  ayudante: 'Cristian Chávez',
  prueba: 'Interrogación 3',
  romano: 'III',
  tema: 'Dualidad',
  alcance: r`Solo el §3 del apunte del profesor, «Dualidad» (pp. 13–25): el dual y el bidual, Hahn–Banach, las topologías débiles, los espacios reflexivos y la representación de duales.`,
  fecha: [2026, 11, 10],
  fechaLarga: 'martes 10 de noviembre de 2026'
};

/** Medianoche local del día de la prueba. */
export function fechaPrueba() {
  const [a, m, d] = CURSO.fecha;
  return new Date(a, m - 1, d);
}

/** Días de calendario que faltan desde `hoy` (local) hasta la prueba; 0 el mismo día. */
export function diasQueFaltan(hoy) {
  const h = hoy || new Date();
  const h0 = new Date(h.getFullYear(), h.getMonth(), h.getDate());
  return Math.round((fechaPrueba() - h0) / 86400000);
}

/* Los PDF que el usuario armó en LaTeX (interr_3/), copiados a pdf/.
   No hay nada del profesor ni de Conway: esos no se publican. */
export const DOCUMENTOS = [
  { id: 'formulario-legal', archivo: 'pdf/formulario_I3_legal.pdf', portada: 'pdf/formulario_I3_legal.png',
    titulo: 'Formulario legal', paginas: 6,
    sub: r`El que se lleva a la prueba: 6 planas (3 hojas, doble faz), sin demostraciones. Cajas Hip. / Tesis / Símb. y Consecuencias.` },
  { id: 'formulario-estudio', archivo: 'pdf/formulario_I3_estudio.pdf', portada: 'pdf/formulario_I3_estudio.png',
    titulo: 'Formulario de estudio', paginas: 6,
    sub: r`Las mismas cajas con la demostración de cada una, paso a paso y con la justificación a la derecha. Para los simulacros 1 a 3.` },
  { id: 'apunte', archivo: 'pdf/apunte_dualidad_mejorado.pdf', portada: 'pdf/apunte_dualidad_mejorado.png',
    titulo: 'Apunte mejorado', paginas: 36,
    sub: r`El §3 del profesor, ordenado y con todas las demostraciones que deja como ejercicio, más Conway y los extras H1–H9.` },
  { id: 'guia', archivo: 'pdf/guia_simulacros_I3.pdf', portada: 'pdf/guia_simulacros_I3.png',
    titulo: 'Guía y simulacros', paginas: 35,
    sub: r`Pronóstico, los 13 ejercicios guiados, los 6 simulacros con sus pautas y el test relámpago.` }
];
