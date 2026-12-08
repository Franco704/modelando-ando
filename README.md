# Modelando Ando

Guía de estudio de **Sistemas y Procesos de Negocio (UTN-FRT, 1.er año)**, armada con el material de la cátedra: los cuadernillos de cada unidad, las presentaciones, los trabajos prácticos y el final. Sirve para la cursada y para preparar el final.

- **Unidad 1, Teoría General de los Sistemas:** concepto de sistema, parámetros y frontera, metodología sistémica de cinco pasos, diagrama de bloques, clasificación y conceptos derivados.
- **Unidad 2, Las organizaciones:** el hombre y los sistemas sociales, la organización como sistema abierto, su clasificación, administración y productividad, costos y punto de equilibrio, planificación con Gantt.
- **Unidad 3, Estructura organizativa:** áreas funcionales, estructuras y departamentalización, organigramas según IRAM (codificación, dotación y descripción literal).
- **Unidad 4, Sistemas de información:** dimensiones, TPS, MIS, DSS y ESS, aplicaciones empresariales, estrategia competitiva y ética.
- **Unidad 5, Procesos de negocio y BPMN:** reingeniería (Hammer y Champy), elementos de BPMN y cómo pasar de un enunciado al diagrama.
- **17 laboratorios:** diagrama de bloques, termostato con retroalimentación, metodología sistémica sobre Fresco Market, clasificadores de sistemas y organizaciones, entorno, productividad, punto de equilibrio, Gantt con camino crítico, departamentalización, organigrama de Rosa S.A., de datos a información, pirámide de Laudon, cinco fuerzas de Porter, IBM Credit antes y después, simulador de tokens BPMN y armado del proceso del final.
- **7 juegos:** conceptos de la TGS, sectores de la economía, departamentalización, tipos de sistemas, símbolos BPMN, ordenar procesos y verdadero o falso.
- **Resueltos:** el final del 21/03/2025 (caso EANA) y los TP 1 y TP 2 de 2024, más autoevaluación, simulacros por unidad y repaso de falladas.

Las cuentas (punto de equilibrio, productividad, Gantt, codificación y dotación de organigramas) y el motor de tokens BPMN tienen pruebas: `npm test`.

Sitio en GitHub Pages: [franco704.github.io/modelando-ando](https://franco704.github.io/modelando-ando/)

## Gracias

- **Valentin Villa**, por juntar y compartir todo el material de la materia.

## Cómo está hecha

HTML, CSS y JavaScript con módulos ES, sin build ni dependencias. Para verla en tu compu levantá un servidor estático en la carpeta (por ejemplo `python3 -m http.server`) y abrí `http://localhost:8000`. El progreso se guarda en el navegador (clave `modelando-ando:v1`).

```
src/
  main.js            raíz de composición: conecta almacén, router y vistas
  nucleo/            router por hash y almacén observable del progreso
  economia/          margen, punto de equilibrio y productividad
  planificacion/     Gantt: fechas hábiles, holguras y camino crítico
  organizacion/      empresas de ejemplo, codificación, dotación y descripción literal
  procesos/          catálogo de procesos BPMN y motor de tokens (sin DOM)
  graficos/          dibujo SVG de procesos BPMN y organigramas
  ui/atomos|moleculas|organismos/   componentes en atomic design
  temario/           índice de la materia y un archivo por módulo
  laboratorios/      un archivo por laboratorio, más su registro
  juegos/            un archivo por juego, más su registro
  examenes/          final y trabajos prácticos resueltos
  estudio/           otras guías
  vistas/            páginas
styles/              tokens, base y una hoja por nivel de atomic design
tests/               node --test
```
