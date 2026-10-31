/* ============================================================
   content/plan.js — el calendario de la guía (Parte 0)

   Once días, del viernes 30 de octubre al lunes 9 de noviembre, y la
   prueba el martes 10. Primero se lee y se practica con el formulario de
   ESTUDIO; la última semana, los simulacros en condiciones de prueba
   (2 h, sin mirar la pauta): del 1 al 3 con el de estudio, del 4 al 6
   solo con el LEGAL.

   `fecha` en partes, local (ver content/curso.js).
   ============================================================ */

const r = String.raw;

export const PLAN = [
  { fecha: [2026, 10, 30], dia: 'vie 30 oct', tipo: 'lectura', horas: '3 h',
    md: r`Apunte §3.0–3.1 y §3.2 hasta el [[cor-3.6|Cor 3.6]], siguiendo las demostraciones del formulario de estudio (planas 1–2). Guía: [[ej:ej-3.1.2|E1]], [[ej:ej-3.1.4|E2]], [[ej:ej-3.1.3|E3]] y [[ej:ej-3.1.1|E4]].`,
    ir: [['#/materia/3-1', 'Capítulo I'], ['#/materia/3-2', 'Capítulo II']] },
  { fecha: [2026, 10, 31], dia: 'sáb 31 oct', tipo: 'lectura', horas: '3 h',
    md: r`Apunte §3.2: la separación ([[lema-minkowski|Minkowski]], [[teo-3.3|Teo 3.3]], [[cor-3.7|Cor 3.7–3.9]]), [[h1a|H1]], límites de Banach y A9.1. Guía: [[ej:a10-1|E5]], [[ej:a10-2|E6]], [[ej:ej-3.2.1|E7]] y [[ej:a9-1|E8]].`,
    ir: [['#/materia/3-2/lema-minkowski', 'La separación'], ['#/ejercicios', 'Ejercicios']] },
  { fecha: [2026, 11, 1], dia: 'dom 1 nov', tipo: 'simulacro', horas: '3 h',
    md: r`**[[sim:sim-1|Simulacro 1]]** (2 h, con el formulario de estudio) y su corrección; rehacer lo fallado.`,
    ir: [['#/simulacros/sim-1', 'Simulacro 1']] },
  { fecha: [2026, 11, 2], dia: 'lun 2 nov', tipo: 'lectura', horas: '3 h',
    md: r`Apunte §3.3 completo. Guía: [[ej:ej-3.3.5|E9]] y [[ej:ej-3.3.6|E10]].`,
    ir: [['#/materia/3-3', 'Capítulo III']] },
  { fecha: [2026, 11, 3], dia: 'mar 3 nov', tipo: 'simulacro', horas: '3 h',
    md: r`**[[sim:sim-2|Simulacro 2]]** (con el formulario de estudio) y su corrección.`,
    ir: [['#/simulacros/sim-2', 'Simulacro 2']] },
  { fecha: [2026, 11, 4], dia: 'mié 4 nov', tipo: 'lectura', horas: '3 h',
    md: r`Apunte §3.4–3.5. Guía: [[ej:e11|E11]], [[ej:e12|E12]] y [[ej:e13|E13]].`,
    ir: [['#/materia/3-4', 'Capítulo IV'], ['#/materia/3-5', 'Capítulo V']] },
  { fecha: [2026, 11, 5], dia: 'jue 5 nov', tipo: 'simulacro', horas: '3,5 h',
    md: r`**[[sim:sim-3|Simulacro 3]]** (con el formulario de estudio) y su corrección. Test relámpago.`,
    ir: [['#/simulacros/sim-3', 'Simulacro 3'], ['#/relampago', 'Test relámpago']] },
  { fecha: [2026, 11, 6], dia: 'vie 6 nov', tipo: 'simulacro', horas: '3 h',
    md: r`**[[sim:sim-4|Simulacro 4]]**, *solo con el formulario legal*, y su corrección.`,
    ir: [['#/simulacros/sim-4', 'Simulacro 4']] },
  { fecha: [2026, 11, 7], dia: 'sáb 7 nov', tipo: 'simulacro', horas: '3,5 h',
    md: r`**[[sim:sim-5|Simulacro 5]]** (legal) y su corrección. Demostraciones de memoria 1–6.`,
    ir: [['#/simulacros/sim-5', 'Simulacro 5'], ['#/relampago/demostraciones', 'Demostraciones']] },
  { fecha: [2026, 11, 8], dia: 'dom 8 nov', tipo: 'simulacro', horas: '3,5 h',
    md: r`**[[sim:sim-6|Simulacro 6]]** (legal) y su corrección. Demostraciones de memoria 7–12.`,
    ir: [['#/simulacros/sim-6', 'Simulacro 6'], ['#/relampago/demostraciones', 'Demostraciones']] },
  { fecha: [2026, 11, 9], dia: 'lun 9 nov', tipo: 'repaso', horas: '1,5 h',
    md: r`Repaso liviano: rehacer los 2–3 problemas que más costaron; releer «Si piden → usa», la lista de trampas y las notas propias. Imprimir el legal a doble faz (3 hojas = 6 planas). Dormir bien.`,
    ir: [['#/formulario/si-piden', 'Si piden → usa'], ['#/pronostico/trampas', 'Trampas']] },
  { fecha: [2026, 11, 10], dia: 'mar 10 nov', tipo: 'prueba', horas: '',
    md: r`**La prueba.** Quince minutos antes: mirar la tabla «Si piden → usa» y la lista de trampas.`,
    ir: [['#/formulario/si-piden', 'Si piden → usa']] }
];

export const SI_TE_ATRASAS = [
  r`No te saltes los simulacros 4–6 con el formulario legal: son el ensayo real.`,
  r`Junta la lectura del apunte con los ejercicios guiados, leyendo solo los recuadros y las líneas *Idea*.`,
  r`Si en un simulacro no alcanzas a todo, prioriza P1 y P2, que es lo más probable (ver el pronóstico).`
];

export const CORREGIR = [
  r`Leer primero la línea **Idea** de la pauta: dice qué caja había que abrir. Si no la encontraste en la prueba, el problema es de *ubicación*: vuelve a la tabla «Si piden → usa».`,
  r`Comparar paso a paso. Un paso sin justificación entre corchetes es puntaje perdido.`,
  r`Leer los **Errores típicos** y anotar los tuyos, a mano, en el recuadro de notas propias del formulario legal (al final de la plana 6).`,
  r`Si el problema era «demuestre el teorema X» y no salía, esa demostración va a la lista de memoria.`
];

/** La fila de un día (local), o null. */
export function filaDe(fecha) {
  const f = fecha || new Date();
  return PLAN.find(p => p.fecha[0] === f.getFullYear() && p.fecha[1] === f.getMonth() + 1 && p.fecha[2] === f.getDate()) || null;
}
