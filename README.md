# Open source para producto · Seis herramientas de fiar

**Una lista abierta de [Cardan School](https://www.cardanschool.com/es?utm_source=open-source-para-producto&utm_medium=readme&utm_campaign=adviento-2026) · YOUR AI-NATIVE SCHOOL.**

Herramientas open source para el trabajo de producto y de diseño: dibujar un flujo, prototipar, documentar
componentes, medir y probar tus prompts. Todas tienen una licencia reconocida, mucha gente detrás y actividad reciente.

Pega esto en Claude, ChatGPT, Codex o el asistente que uses:

```
Necesito [lo que haces cada semana]. Recomiéndame una herramienta de github.com/CardanSchool/open-source-para-producto y, antes de que la use, comprueba en su repo las cuatro señales: cuándo se tocó por última vez, la licencia, las estrellas y quién está detrás. Si tiene versión web oficial, dime cuál.
```

## La lista

Datos de GitHub del 4 de diciembre de 2026. Cambian cada día: tu asistente los comprueba de nuevo antes de recomendarte una.

| Para | Herramienta | Licencia | Estrellas | Quién está detrás | Cómo empezar |
|---|---|---|---|---|---|
| Bocetos y diagramas a mano alzada | [Excalidraw](https://github.com/excalidraw/excalidraw) | MIT | 137 mil | Organización excalidraw, unas 380 personas han aportado | En el navegador: [excalidraw.com](https://excalidraw.com) |
| Diagramas escritos (flujos, journeys, estados) que tu IA puede generar | [Mermaid](https://github.com/mermaid-js/mermaid) | MIT | 91 mil | Organización mermaid-js, unas 870 personas han aportado | En el navegador: [mermaid.live](https://mermaid.live) |
| Diseño y prototipos | [Penpot](https://github.com/penpot/penpot) | MPL-2.0 | 63 mil | Organización penpot, unas 390 personas han aportado | En el navegador: [penpot.app](https://penpot.app) |
| Catálogo de componentes de tu design system | [Storybook](https://github.com/storybookjs/storybook) | MIT | 92 mil | Organización storybookjs, unas 2.900 personas han aportado | Lo instala tu agente de código en tu proyecto: [storybook.js.org](https://storybook.js.org) |
| Analítica web sencilla y respetuosa con la privacidad | [Plausible](https://github.com/plausible/analytics) | AGPL-3.0 | 30 mil | Organización plausible, unas 120 personas han aportado | [plausible.io](https://plausible.io) (de pago, desde 9 $ al mes, con prueba gratis) o instalado en tu servidor |
| Evals de tus prompts: comprobar si un cambio va a mejor o a peor | [promptfoo](https://github.com/promptfoo/promptfoo) | MIT | 28 mil | Organización promptfoo, unas 400 personas han aportado | Lo instala tu agente de código: [promptfoo.dev](https://www.promptfoo.dev) |

## Fallos de seguridad: lo normal es que los haya

Todas estas herramientas han tenido fallos de seguridad. Lo que las hace de fiar es que **los publican y los arreglan**:
cada repo tiene una página de avisos (pestaña *Security* → *Advisories*) con el fallo y la versión que lo corrige.

| Herramienta | Avisos publicados (4/12/2026) | El más reciente |
|---|---|---|
| promptfoo | 0 | — |
| Plausible | 2 | Grave, 23/11/2026, corregido en la versión 3.2.2 |
| Excalidraw | 3 | Medio, 21/04/2026 |
| Storybook | 4 | Crítico, 12/10/2026, en el servidor de desarrollo; corregido en 8.6.19, 9.1.21 y 10.6.2 |
| Mermaid | 14 | Medio, 04/08/2026 |
| Penpot | 37 | Medio, 16/11/2026 (ese día también uno crítico, corregido en 2.18.7) |

Por eso: **usa la versión web oficial cuando la haya** (la mantiene quien la hace) y, **si la instalas, tenla siempre en la
última versión**.

## Las cuatro señales

1. **Cuándo se tocó por última vez.** Si nadie lo ha cambiado en meses, puede estar abandonado.
2. **La licencia.** MIT, Apache o MPL te dejan usarlo y cambiarlo casi sin límites. AGPL también, pero si lo
   modificas y lo ofreces a otros por internet, tienes que compartir tus cambios.
3. **Las estrellas.** Cuánta gente lo sigue. Muchas estrellas no garantizan nada, pero pocas obligan a mirar más.
4. **Quién está detrás.** Una organización con muchas personas aportando es más de fiar que una sola cuenta.

Y una más, si vas a instalarlo: mira si el repo tiene un archivo `SECURITY.md`, que dice cómo avisar de un fallo de
seguridad.

## Open source no siempre es libre

Algunos proyectos muy conocidos publican su código con una licencia propia o mixta, no con una estándar: en GitHub la
licencia sale como «Other» o no sale. Pasa, por ejemplo, con n8n, tldraw u Open WebUI. Son útiles, pero antes de usarlos
en una empresa hay que leer su licencia.

## De dónde salen los datos

- **Licencia, estrellas, actividad y quién está detrás:** la API de GitHub de cada repo, consultada el 4/12/2026.
- **Avisos de seguridad:** la página *Security → Advisories* de cada repo, el mismo día.
- **Qué exige la AGPL:** su texto oficial, sección 13 ([gnu.org/licenses/agpl-3.0](https://www.gnu.org/licenses/agpl-3.0.html)).
- **Licencias propias de n8n, tldraw y Open WebUI:** el archivo de licencia de cada repo (*Sustainable Use License*,
  *tldraw license* y *Open WebUI License*).
- **Precio de Plausible:** [plausible.io](https://plausible.io), el 2/12/2026.

## Para ir más lejos

Probar tus prompts con evals (promptfoo, en esta lista) es el primer paso. Las evals de un producto con IA (jueces,
datasets que crecen con lo que pasa en producción y trazas del agente) se ven en **Features Agénticas**, uno de los
cuatro cursos del **AI Product Engineer Path** de Cardan School: trabaja con agentes, define productos agénticos y
llévalos a producción. 4 cursos, 2 libros y unas 100 horas.

[📄 Descárgate el temario del AI Product Engineer Path](https://www.cardanschool.com/es/full-path-landing?utm_source=open-source-para-producto&utm_medium=readme&utm_campaign=adviento-2026#temario)

## Mejóralo tú

¿Usas una herramienta open source en tu trabajo de producto que debería estar aquí, o un dato de la lista se ha
quedado viejo? Pega esto en tu agente de código:

```
Quiero proponer una herramienta para github.com/CardanSchool/open-source-para-producto. Comprueba las cuatro señales y, si las cumple, prepárame la issue.
```

Tu asistente sigue [`AGENTS.md`](AGENTS.md): comprueba las señales en el repo de la herramienta, te enseña el texto y no
envía nada sin tu OK. Qué entra en la lista, en [`CONTRIBUTING.md`](CONTRIBUTING.md).

## Licencia

Textos con licencia [MIT](LICENSE). Hecho por [Cardan School](https://www.cardanschool.com/es?utm_source=open-source-para-producto&utm_medium=readme&utm_campaign=adviento-2026).
Cada herramienta de la lista tiene su propia licencia, la que dice su repo. Los logos de Cardan School no entran en la
licencia.

## Más herramientas de Cardan School

- [Builder Recap](https://github.com/CardanSchool/builder-recap): tu año construyendo con IA, en tarjetas para
  compartir.
- [Platón](https://github.com/CardanSchool/platon): tu prioridad del trimestre, revisada cada viernes con tu
  asistente de IA.
- [Tus primeras evals](https://github.com/CardanSchool/tus-primeras-evals): califica unas salidas de tu prompt y
  escribe tus criterios con tus porqués.
- [Tu calendario de adviento](https://github.com/CardanSchool/ai-advent): el calendario de adviento de tu producto,
  hecho por tu asistente.
- El calendario de adviento de Cardan School: Open source para producto es el día 7. Cada día, una herramienta nueva
  en [www.cardanschool.com/adviento](https://www.cardanschool.com/adviento?utm_source=open-source-para-producto&utm_medium=readme&utm_campaign=adviento-2026).
