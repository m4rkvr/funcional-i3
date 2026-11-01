#!/bin/bash
# ============================================================
#  Las suites de pruebas. Sale con código 1 si alguna falla.
#     bash pruebas/probar.sh            todas
#     bash pruebas/probar.sh --rapido   sin el recorrido a 390 px del navegador
# ============================================================
cd "$(dirname "$0")/.." || exit 1

fallo=0
for suite in probar_modulos probar_contenido probar_sonido; do
  echo ""
  echo "── $suite"
  python3 "pruebas/$suite.py" || fallo=1
done
if [ -f pruebas/probar_figuras.py ]; then
  echo ""
  echo "── probar_figuras"
  python3 pruebas/probar_figuras.py || fallo=1
fi
echo ""
echo "── navegador"
node pruebas/navegador.cjs "$@" || fallo=1

echo ""
if [ $fallo -eq 0 ]; then echo "  ✅ todo en verde"; else echo "  ✗ hay fallos"; fi
exit $fallo
