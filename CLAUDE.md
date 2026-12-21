# CLAUDE.md — awesome-spain

## Objetivo

Selección de software open source que da **soporte específico a España, sus comunidades autónomas y provincias**. Todo el contenido debe estar en español. El nombre del repositorio se mantiene en inglés (`awesome-spain`).

## Criterios de inclusión

### Sí incluir

- Software que interactúa con **instituciones, servicios o infraestructura española** (AEAT, DGT, Catastro, AEMET, Renfe, Redsys, AEMPS, BOE, INE, etc.).
- Integraciones con **empresas cuyo mercado principal es España** (Movistar routers, Securitas Direct, Mercadona, Wallapop, Milanuncios, Idealista, Fotocasa, BiciMAD, iVoox, FilmAffinity, etc.).
- Software de **comunidades autónomas, ayuntamientos y diputaciones** españolas (Consorci AOC, Govern Balear, Junta de Andalucía, CARM, etc.), incluso si el código en sí es genérico (p.ej. un portafirmas), porque está creado y desplegado para la administración española.
- Validadores de **documentos españoles** (DNI, NIE, NIF, CIF, matrículas, NSS, códigos postales).
- Formatos bancarios **específicamente españoles** (cuadernos AEB, Norma 43, formatos CaixaBank, etc.).
- Herramientas para **lenguas cooficiales de España** (catalán, gallego, euskera) cuando están financiadas o producidas por instituciones españolas (Projecte AINA/BSC, CiTIUS/USC, etc.).
- Software **nacido en España para resolver un problema español** que luego se internacionalizó, si sigue teniendo relevancia especial en España (Decidim, CONSUL Democracy, etc.).
- Distribuciones Linux o software educativo de gobiernos autonómicos (Guadalinex, LliureX).

### No incluir

- Software genérico creado por desarrolladores españoles pero sin funcionalidad específica para España (p.ej. una librería de visualización genérica, un framework JS genérico, un sistema de diseño global).
- Software en **idioma español** que no tiene relación con España como país. "Español" ≠ "España". Herramientas de NLP en español genérico, conjugadores de verbos, modelos de voz en español, etc. van en listas de NLP español, no aquí.
- Estándares **europeos genéricos** sin adaptación española (SEPA puro, Euribor, normativas EU genéricas). Excepción: si la librería implementa específicamente la variante española o los cuadernos AEB.
- APIs de empresas **nacidas en España pero globalizadas** cuya API es idéntica en todos los países (p.ej. Glovo Business API).
- Productos SaaS españoles cuya librería open source es para uso internacional sin funcionalidad específica española (p.ej. Quaderno.js para tax compliance global).
- Herramientas IoT genéricas que simplemente se crearon en un FabLab español (Smart Citizen Kit).
- Frameworks o librerías genéricas de desarrollo creadas por gobiernos autonómicos si no tienen funcionalidad específica regional (p.ej. un generador de aplicaciones genérico, un framework Java/JS estándar).

### Zona gris — preguntar al usuario

- Software que **nació en España** para un caso español pero se expandió globalmente → incluir si sigue teniendo relevancia especial aquí.
- Plataformas IoT desplegadas principalmente en ciudades españolas aunque el código sea genérico → incluir con matiz en la descripción.
- Software de gobierno autonómico genérico (sistemas de diseño, portafirmas) → incluir si está activamente en uso por la administración.

## Formato de entradas

```markdown
- [Nombre](https://github.com/owner/repo) [![Stars](...)](stargazers) [![Last Commit](...)](commits) [![Language](...)](repo) [![License](...)](LICENSE) [![Tag](...)](url) - Descripción que empieza en mayúscula y termina en punto.
```

Las insignias se generan automáticamente con `scripts/transform-readme.py`. Para contribuir, basta con añadir la entrada en formato simple:

```markdown
- [Nombre](https://github.com/owner/repo) - Descripción que empieza en mayúscula y termina en punto.
```

- La descripción **no debe empezar con el nombre del proyecto**.
- Máximo una línea por entrada.
- Entradas **ordenadas alfabéticamente** (por nombre visible, sin distinguir mayúsculas/minúsculas) dentro de cada sección y subsección.
- Validar con awesome-lint-extra: `python3 lint.py` o mediante el workflow de CI.
- Evitar el anglicismo «curar/curado» (de *curated*). Según la FundéuRAE, las alternativas preferidas son «selección», «recopilación» o «responsable de contenidos». Ver: https://www.fundeu.es/recomendacion/responsable-de-contenidos-mejor-que-content-curator/

## Mínimo para entrar: rechazo directo

La lista recoge software con recorrido. Se cierra una PR de alta sin más revisión si, el día en que se abre, el repositorio cumple **cualquiera** de estas condiciones.

- Tiene **menos de 5 estrellas**.
- Tiene **menos de 3 meses**. Cuenta la fecha del primer commit; si el autor lo movió desde otro repositorio, cuenta la del original.
- No tiene **ningún commit en la rama por defecto en los últimos 12 meses**.
- Es **un volcado**: uno o dos commits del mismo día, o una copia de los datos de otra web sin el código que los genera.

El software publicado por un organismo oficial (un ministerio, una comunidad autónoma, un ayuntamiento, `ctt-gob-es`) solo está exento del mínimo de estrellas y de los 3 meses de historia. También necesita un commit en la rama por defecto en los últimos 12 meses.

Para comprobar la actividad, busca en el historial de la rama por defecto un commit fechado entre la fecha de apertura de la PR menos 12 meses y el momento de abrirla, incluidos ambos extremos. Usa la fecha del committer. Si el último commit cae fuera del plazo, revisa los anteriores antes de rechazar la propuesta. Para un alta directa, cuenta los 12 meses desde la fecha de alta hacia atrás.

```bash
gh api repos/<owner>/<repo> --jq '{estrellas: .stargazers_count, creado: .created_at}'
# Fecha del primer commit: la última página de commits, de uno en uno.
# Las dos llamadas leen el mismo SHA, así un commit nuevo no mueve la última página.
# Para con error si una llamada falla, si hay más páginas sin enlace a la última o si no sale una fecha,
# en vez de leer la página 1, que tiene el commit más reciente.
# Solo lee la rama por defecto de este repositorio, ordenada por fecha de commit.
# Si el proyecto se movió, o su historia se reescribió o une varios repositorios, busca a mano el primer commit, en el original si lo hay.
(
  h=$(gh api "repos/<owner>/<repo>/commits?per_page=1" -i --jq '.[0].sha') || exit 1
  sha=$(printf '%s\n' "$h" | tail -n 1)
  n=$(printf '%s\n' "$h" | sed -n 's/.*[?&]page=\([0-9]*\)>; rel="last".*/\1/p')
  if [ -z "$n" ] && printf '%s\n' "$h" | grep -q 'rel="next"'; then
    echo "No hay enlace a la última página: no se puede saber el primer commit." >&2; exit 1
  fi
  d=$(gh api "repos/<owner>/<repo>/commits?sha=$sha&per_page=1&page=${n:-1}" --jq '.[0].commit.author.date // empty') || exit 1
  [ -n "$d" ] || { echo "No sale ninguna fecha: no se puede saber el primer commit." >&2; exit 1; }
  echo "$d"
)
```

Respuesta al cerrar, en pocas líneas y sin pedir estrella:

> Gracias por la propuesta. La cierro porque el repositorio todavía no llega al mínimo de la lista: 5 estrellas y 3 meses de historia. Lo que falta: <las estrellas, la historia o las dos cosas>. Hoy tiene <N> estrellas y su primer commit es del <fecha>. Cuando llegue al mínimo, vuelve a mandarlo y lo miro.

Si no hubo actividad en los últimos 12 meses antes de abrir la PR, indica la fecha del último commit anterior a la propuesta.

> Gracias por la propuesta. La cierro porque cuando abriste la PR el <fecha> no había ningún commit en la rama por defecto en los últimos 12 meses. El último hasta entonces era del <fecha>. Si el proyecto ya cumple el mínimo, vuelve a mandarlo y lo miro.

Si el motivo es que copia los datos de otro sitio sin el código que los genera, dilo en su lugar:

> Gracias por la propuesta. La cierro porque el repositorio es una copia de datos publicados en otro sitio, sin el código que los genera, y la lista no recoge copias de datos sin ese código. Si publicas ese código, vuelve a mandarlo y lo miro.

Si el motivo es que toda su historia son uno o dos commits del mismo día:

> Gracias por la propuesta. La cierro porque toda la historia del repositorio son uno o dos commits del mismo día, y la lista solo recoge proyectos con algo de recorrido. Cuando tenga más historia, vuelve a mandarlo y lo miro.

## Verificación antes de añadir

Si pasa el mínimo, comprobar:

- **Existe y es público**: el enlace GitHub funciona y el repo no es privado.
- **No está archivado ni en solo lectura**: si lo está, la PR se cierra sin añadirlo a ningún sitio; `DELETED.md` solo recoge lo que estuvo en la lista.
- **Funciona hoy**: si **consume un servicio** (una API, una sede electrónica, una web que raspa), sigue haciéndolo. Si **no consume ninguno** (un validador de NIF, un lector de cuadernos AEB, una librería XAdES, un dataset), su lógica o sus datos siguen siendo correctos. Antes de fusionar, se ejecuta o se coteja con la fuente oficial.
- **No es un duplicado**: cruzar con `README.md` y `DELETED.md`. Si ya hay una entrada mantenida que hace lo mismo, la nueva tiene que aportar algo más.
- **Calidad mínima**: tiene documentación básica (README) y no es un repositorio vacío o de pruebas.
- **La descripción es fiel**: el lenguaje, el alcance y las etiquetas de servicio coinciden con lo que hace el repositorio.

## Permanencia: qué se queda y qué se retira

Para quedarse hace falta un commit en la rama por defecto en los últimos 12 meses, salvo en los dos casos que se indican abajo. Nada se retira sin que Sergio lo apruebe.

- **Archivado, en solo lectura o desaparecido**: se retira siempre.
- **Roto**: se retira, tenga la edad que tenga. Hay que enseñar el fallo: ejecutar el proyecto, comprobar que el servicio que consume ya no responde como espera o, si es un dataset, cotejar sus datos con la fuente oficial y señalar dónde no coinciden.
- **Sustituido**: si otra entrada mantenida de la lista hace lo mismo, la vieja se retira. Va a `DELETED.md` con el enlace a la que la sustituye.
- **Sirve a un sistema retirado**: se retira aunque sea oficial.
- **Sin commits en la rama por defecto en los últimos 12 meses**. Se retira. Mira la fecha del último commit de esa rama porque las ramas de bots pueden actualizar `pushed_at`. Las dos únicas excepciones se aplican cuando no se da ninguno de los casos anteriores.
  - Lo publica un **organismo oficial** y sigue dando soporte a un sistema en servicio.
  - Tiene **uso extendido** (unas 100 estrellas o más, o descargas o dependientes reales en su registro de paquetes), se ha comprobado que funciona hoy y ninguna entrada mantenida de la lista hace lo mismo. Para comprobarlo, ejecútalo o contrástalo con el servicio o los datos que utiliza.

Busca un sucesor mantenido antes de retirar una entrada por inactividad. Si cumple el mínimo para entrar, sustitúyela y enlaza el sucesor en `DELETED.md`. Justifica en la PR cada excepción que mantengas. En caso de duda, retira la entrada.

La revisión es trimestral. Lista las entradas archivadas y las que no tienen ningún commit en la rama por defecto en los últimos 12 meses. Revisa cada una con estos criterios y enseña la tabla con la propuesta a Sergio antes de mover nada a `DELETED.md`. Si una entrada está rota, sirve a un sistema retirado o tiene un sustituto mantenido en la lista, propón retirarla en cuanto lo detectes.

## Pull requests y contribuciones

- Las PRs deben usar la plantilla en `.github/PULL_REQUEST_TEMPLATE.md`.
- **Obligatorio**: incluir en la PR la **URL del servicio, API o institución española** a la que el software da soporte (p.ej. aeat.es, renfe.com, catastro.meh.es). Esto permite verificar que el proyecto es relevante.
- Hay issue templates para sugerir proyectos (`anadir-proyecto.md`) y para solicitar retirada (`retirar-proyecto.md`).
- Si un repo está archivado o ya no existe, se propone retirarlo y pasa a `DELETED.md` cuando Sergio lo aprueba (ver «Permanencia»).

## Respuesta a quien abre una PR

Quien añade su proyecto a la lista quiere que se vea. Cuantas más estrellas tiene awesome-spain, más arriba sale en GitHub y más gente llega a cada entrada, así que darle una estrella también beneficia a quien contribuye. Toda respuesta a una PR de otra persona lo aprovecha:

- **Antes de responder, comprueba si ya le ha dado una estrella:**
  ```bash
  gh api --paginate repos/GeiserX/awesome-spain/stargazers --jq '.[].login' | grep -qix '<login>' && echo "ya tiene estrella"
  ```
  Si no sale nada (o `gh` falla), usa la frase condicional «si no le has dado ya una estrella».
- **PR fusionada:** da las gracias e invita a dar la estrella explicando qué gana con ello. Si ya la tiene, agradécela en vez de pedirla.
  > ¡Gracias, ya está en la lista! Si no le has dado ya una estrella ⭐ a awesome-spain, te animo a hacerlo: cuantas más estrellas tiene la lista, más arriba sale en GitHub y más gente descubre tu proyecto.
- **PR cerrada por no llegar al mínimo:** usa la respuesta de «Mínimo para entrar». No hace falta revisar el código ni los datos.
- **PR cerrada sin fusionar:** no se pide estrella por defecto, porque es pedir algo a cambio de un no. Solo se pide cuando le beneficia de verdad: la entrada pasa a otra de nuestras listas, o le invitas a volver cuando el proyecto cumpla los criterios.
- Responde en el idioma en que escribió el autor (castellano por defecto), tuteando y en pocas líneas.

## Estructura

- Secciones con `##`, subsecciones con `###`.
- Las secciones suelen tener al menos 3 entradas, pero se admiten secciones con 1-2 entradas en casos excepcionales si el nicho es suficientemente relevante para España.
- Tabla de contenido al inicio entre comentarios `<!--lint disable/enable awesome-list-item-->`.
- Al final: sección Contribuir, Nota y Descargo de responsabilidad.

## Temas prohibidos

No se aceptan proyectos de: pornografía, NSFW, loterías, apuestas, religión, política partidista.

## Difusión

- Notificar a propietarios de repos incluidos abriendo un issue con título "Incluido en awesome-spain 🇪🇸" y mensaje breve en español (tuteo) ofreciendo retirar si prefieren. Solo 1 issue por organización/usuario — no spamear repos del mismo propietario.
- Publicar en comunidades españolas de desarrollo (Meneame, Reddit r/spain, Slacks españoles) tras alcanzar masa crítica.
- Enviar PR a [sindresorhus/awesome](https://github.com/sindresorhus/awesome) después de 30 días desde la creación del repo.

---

*Generated by [LynxPrompt](https://lynxprompt.geiser.cloud) CLI*

<!-- BEGIN BEADS INTEGRATION v:1 profile:minimal hash:6cd5cc61 -->
## Beads Issue Tracker

This project uses **bd (beads)** for issue tracking. Run `bd prime` to see full workflow context and commands.

### Quick Reference

```bash
bd ready              # Find available work
bd show <id>          # View issue details
bd update <id> --claim  # Claim work
bd close <id>         # Complete work
```

### Rules

- Use `bd` for ALL task tracking — do NOT use TodoWrite, TaskCreate, or markdown TODO lists
- Run `bd prime` for detailed command reference and session close protocol
- Use `bd remember` for persistent knowledge — do NOT use MEMORY.md files

**Architecture in one line:** issues live in a local Dolt DB; sync uses `refs/dolt/data` on your git remote; `.beads/issues.jsonl` is a passive export. See https://github.com/gastownhall/beads/blob/main/docs/SYNC_CONCEPTS.md for details and anti-patterns.

## Agent Context Profiles

The managed Beads block is task-tracking guidance, not permission to override repository, user, or orchestrator instructions.

- **Conservative (default)**: Use `bd` for task tracking. Do not run git commits, git pushes, or Dolt remote sync unless explicitly asked. At handoff, report changed files, validation, and suggested next commands.
- **Minimal**: Keep tool instruction files as pointers to `bd prime`; use the same conservative git policy unless active instructions say otherwise.
- **Team-maintainer**: Only when the repository explicitly opts in, agents may close beads, run quality gates, commit, and push as part of session close. A current "do not commit" or "do not push" instruction still wins.

## Session Completion

This protocol applies when ending a Beads implementation workflow. It is subordinate to explicit user, repository, and orchestrator instructions.

1. **File issues for remaining work** - Create beads for anything that needs follow-up
2. **Run quality gates** (if code changed) - Tests, linters, builds
3. **Update issue status** - Close finished work, update in-progress items
4. **Handle git/sync by active profile**:
   ```bash
   # Conservative/minimal/default: report status and proposed commands; wait for approval.
   git status

   # Team-maintainer opt-in only, unless current instructions forbid it:
   git pull --rebase
   git push
   git status
   ```
5. **Hand off** - Summarize changes, validation, issue status, and any blocked sync/commit/push step

**Critical rules:**
- Explicit user or orchestrator instructions override this Beads block.
- Do not commit or push without clear authority from the active profile or the current user request.
- If a required sync or push is blocked, stop and report the exact command and error.
<!-- END BEADS INTEGRATION -->

## Where the tracker syncs

This repo is public, so its tracker syncs only to the private remote named by `sync.remote` in `.beads/config.yaml`. The block above says sync uses "your git remote". Here that never means this GitHub repo. Don't add it as a Dolt remote and don't push `refs/dolt/*` to it.
