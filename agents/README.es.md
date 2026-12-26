# Blood for Agents (BFA)

[English](README.md) · **Español** · [Lecciones](../README.es.md) · [Contribuir](../CONTRIBUTING.md)

BFA organiza el código de Blood by Example por tarea. Los ejemplos se probaron con Blood 0.0.23. Sus funciones internas sirven como referencia para adaptar el patrón a otro proyecto.

## Skill para agentes

La [skill bfa](../skills/bfa/SKILL.md) orienta al agente para elegir entre buscar, leer y verificar. Usa los comandos disponibles en la instalación activa. La skill se distribuye por separado del ejecutable.

En una copia de confianza que contenga `skills/bfa`, ejecuta desde la raíz del repositorio estos comandos para que Codex la descubra en tus proyectos. El enlace sigue los cambios de esta copia.

```sh
mkdir -p "$HOME/.agents/skills"
dest="$HOME/.agents/skills/bfa"
if [ -d "$PWD/skills/bfa" ] && [ ! -e "$dest" ] && [ ! -L "$dest" ]; then
  ln -s "$PWD/skills/bfa" "$dest"
fi
```

Prueba con «Usa $bfa para explicarme cuándo elegir race_ok frente a race sin ejecutar la lección». Si solo quieres comprobar el ejemplo, pide «Usa $bfa para verificar replicas y dime cuántas pruebas pasaron».

## Instala el comando bfa

### Linux · ARM64 y AMD64

Descarga `SHA256SUMS.txt` y el archivo de tu arquitectura desde [v0.4.1](https://github.com/Auhely/blood-by-example/releases/tag/v0.4.1) en una carpeta vacía. Usa `arm64` para `aarch64` o `amd64` para `x86_64` con x86-64-v3. El instalador incluye las 40 lecciones. Necesitas conexión, permisos de escritura en tu directorio personal y los [requisitos de Linux](../docs/linux.md). Recomendamos Ubuntu 24.04 con Clang 19.

```sh
arch=arm64  # o amd64
file="bfa-install-v0.4.1-linux-$arch.tar.gz"
grep -F "  $file" SHA256SUMS.txt | sha256sum -c - &&
  tar -xzf "$file" && ./bfa-install
export PATH="$HOME/.local/bin:$PATH"
bfa --lang es
bfa --lang es doctor
bfa --lang es lesson deadline
```

El instalador busca Blood 0.0.23 en el `PATH`, en BFA y en la instalación habitual de Blood. Si falta, te pide permiso para descargarlo de [la versión oficial](https://github.com/anomalyco/blood/releases/tag/v0.0.23). Pulsa `y` para aceptar. Comprueba el SHA-256 fijado en el [código](https://github.com/Auhely/blood-by-example/blob/v0.4.1/installer/bootstrap.blood) antes de extraerlo en `~/.local/share/bfa/toolchains/v0.0.23`. Esta copia es privada para BFA. Conservas las demás versiones y tu configuración de shell.

Para automatizar la descarga usa `./bfa-install --yes`. Para retirar el enlace conservando las copias y el compilador usa `./bfa-install --uninstall`. Puedes volver a ejecutar el instalador para actualizar BFA. El instalador está escrito en Blood y usa las utilidades del sistema `curl` y `tar`.

### Desde el código fuente · Apple Silicon y Linux

En macOS 15 o posterior, usa las herramientas de línea de comandos de Xcode y [Blood 0.0.23](https://github.com/anomalyco/blood/releases/tag/v0.0.23). Para Mac distribuimos BFA v0.4.1 como código fuente. Descarga `blood-by-example-0.4.1.tar.gz` y `SHA256SUMS.txt` de la misma versión. En una carpeta vacía, verifica el archivo antes de extraerlo.

```sh
grep -F '  blood-by-example-0.4.1.tar.gz' SHA256SUMS.txt | shasum -a 256 -c - &&
  tar -xzf blood-by-example-0.4.1.tar.gz && cd blood-by-example-0.4.1
```

Con Blood 0.0.23 en el `PATH`, ejecuta desde la raíz el [instalador en Blood](../install.blood).

```sh
blood run install.blood
export PATH="$HOME/.local/bin:$PATH"
bfa
bfa --version
bfa --lang es find "primer servidor disponible"
bfa --lang es lesson replicas
bfa lesson replicas --json
```

Si tu terminal no encuentra `bfa`, añade `export PATH="$HOME/.local/bin:$PATH"` a la configuración de tu shell y abre una terminal nueva. El instalador deja intacta esa configuración y respeta los comandos ajenos.

El instalador ejecuta `blood pkg fetch` en la copia nueva de cada lección con dependencias y después comprueba `blood pkg fetch --frozen`. Compara cada `package.lock` byte por byte tras ambos pasos. Si algo falla o cambia el archivo, la versión anterior sigue activa.

Puedes mover la copia de origen después de instalar. Las rutas de los resultados parten de `~/.local/share/bfa/current`. Para verificar lecciones, conserva el compilador Blood en la ubicación que tenía al instalar. Si lo mueves o actualizas el repositorio, repite `blood run install.blood` para preparar una copia nueva y activarla cuando esté lista.

Para retirar el comando, ejecuta `blood run install.blood -- --uninstall` desde el repositorio. Se quita el enlace `~/.local/bin/bfa`. Las copias y cachés de compilación se conservan en `~/.local/share/bfa` para que puedas revisarlas antes de eliminarlas.

## Buscar y leer lecciones

Si usas v0.2.0, instala v0.4.1 con los pasos anteriores. Desde v0.3.0, ejecuta `bfa update` para actualizar BFA y su compilador privado.

```sh
bfa --lang es find "primer servidor que responda bien"
bfa --lang es find repilcas
bfa --lang es show 20
bfa show replicas --json
bfa update --check --json
```

Si la búsqueda original no encuentra nada, BFA prueba expresiones equivalentes en ambos idiomas. Ante una errata de una letra, incluida una transposición, la terminal propone una corrección cuando hay una única opción y esta identifica una sola lección. `find --json` conserva el formato v1. Una sugerencia deja `results` vacío.

Para recibir una corrección en JSON, usa `bfa find --suggest repilcas --json`. Mantén `--json` al final. Comprueba primero `ok` y `results`. Si la búsqueda no devuelve resultados y una sola corrección identifica una única lección, el campo adicional `suggestion` contiene `{"query":"replicas","package":"replicas","lesson":20}`. Con coincidencias o sin una corrección inequívoca, vale `null`.

Si buscas una diferencia, prueba `bfa find --suggest "race vs race_ok" --json`. También acepta «¿Cuál es la diferencia entre race y race_ok en Blood?». Cuando la consulta no tiene resultados, BFA puede proponer buscar los dos conceptos juntos si identifican una única lección que declara ambos. Conserva `results` vacío hasta que repitas la búsqueda.

Para combinar operaciones, prueba `bfa find --suggest "etiquetas únicas" --json`. Si dos consultas complementarias identifican una lección cada una, aparece `related_queries` con dos objetos que contienen `query`, `package` y `lesson`. Aquí `trim` lleva a `labels` para separar y limpiar campos, y `deduplication` lleva a `devices` para contar valores distintos. `results` sigue vacío y `suggestion` vale `null`. Puedes leer ambos paquetes con `show` y probar el código combinado en tu proyecto. El campo adicional solo aparece para las combinaciones reconocidas.

Pasa `query` como un único argumento a `find` para repetir la búsqueda o usa `package` con `show` para leer el ejemplo. La sugerencia no ejecuta ni verifica código. Al omitir `--suggest`, el campo tampoco aparece.

`show` lee la lección por número o nombre sin iniciar el compilador. El JSON incluye los metadatos en `lesson`, el archivo completo con las pruebas en `code`, sus nombres en `test_names` y ambas guías en `guide_en` y `guide_es`. Los campos `lesson.verified`, `lesson.tests` y `lesson.output` quedan en `null`. Usa `lesson` para comprobar el comportamiento.

### Actualizar una instalación

```sh
bfa update --check    # Consulta BFA y Blood sin instalar
bfa update            # Actualiza BFA y su Blood compatible
bfa update --blood    # Conserva BFA y actualiza solo su Blood privado
bfa update --rollback # Recupera ambos sin conexión
```

Los cuatro comandos admiten `--json`. Los campos `current` y `latest` identifican BFA. `blood_current` y `blood_latest` identifican el compilador activo y el propuesto. Una copia de desarrollo puede consultar versiones. Para instalar o restaurar usa el comando activo de `~/.local/bin`.

Ejecutar `update` o `update --blood` autoriza la descarga sin otra pregunta. BFA consulta el manifiesto `bfa-blood.json` de la última versión estable o, con `--blood`, el de la etiqueta instalada. Solo ofrece el Blood probado para esa versión de BFA. Si falta el manifiesto o la etiqueta, conserva la instalación. La vista previa sin publicar carece de etiqueta propia.

BFA verifica las huellas SHA-256 del manifiesto y de las fuentes con los datos de GitHub. Estas huellas proceden del mismo servicio y no constituyen una firma independiente. Si hace falta, descarga Blood del repositorio oficial, verifica su huella y versión y lo guarda en `~/.local/share/bfa/toolchains/`. Conserva el Blood del sistema. Para actualizar solo Blood, copia el CLI y las lecciones, aplica el catálogo y bloqueos publicados y verifica las dependencias congeladas. Cambia `current` al final. Para volver atrás conserva la copia anterior y su compilador. La caché de paquetes se comparte.

## Diagnostica tu entorno

```sh
bfa --lang es doctor
bfa doctor --json
```

Usa [doctor](doctor.blood) antes de verificar lecciones o si cambiaste de equipo. Comprueba el sistema y la arquitectura, valida el catálogo y consulta las versiones de Blood, Clang y Git. El comando instalado usa el Blood que eligió el instalador. Desde el repositorio, `./bfa doctor` usa el del `PATH`.

El resultado `6/6 sin conexión` indica que Blood pudo validar las seis lecciones con dependencias usando la caché local. Para cada una ejecuta `blood pkg fetch --frozen --offline` en una copia temporal del manifiesto y el bloqueo. No instala herramientas, descarga paquetes ni ejecuta lecciones. Si la caché está vacía, vuelve a ejecutar el instalador con conexión. En una copia de desarrollo, revisa el bloqueo y ejecuta `blood pkg fetch` en cada carpeta indicada antes de repetir el diagnóstico.

En Linux, el `doctor` de 0.4.1 avisa si `asm/errno.h` apunta a `/usr/lib/linux/uapi/` y la versión detectada de Blood es anterior a 0.0.22 o desconocida. Comprueba el enlace nativo con `bfa --lang es lesson desktop`. Para probar las 40 lecciones ejecuta `bfa all`.

El JSON de diagnóstico es idéntico en ambos idiomas. Lee `checks[].id`, `status` (`pass`, `warn`, `fail` o `skip`), `detail` y `hint`. El campo `dependencies` incluye `total`, `verified` y los nombres en `failed`, o vale `null` si no se pudo comprobar la caché. Los avisos permiten continuar con salida 0. Un fallo devuelve `ok: false` y salida 1. Un argumento inválido devuelve el error de uso habitual.

## Prueba cambios en la copia de desarrollo

Desde la raíz del repositorio, con Blood 0.0.23 en el `PATH`, compila el CLI y busca una lección.

```sh
(cd agents && blood build -o ../bfa)
./bfa --lang es --help
./bfa --version
./bfa --lang es doctor
./bfa --lang es find "cancelar una petición lenta"
./bfa --lang es lesson deadline
./bfa lesson replicas --json
```

`./bfa` abre la ayuda en inglés. Usa `--lang es` para español o `--lang en` para inglés. Puedes poner la opción antes o después del comando, una vez por ejecución y antes de `--json`. Las búsquedas siempre admiten ambos idiomas.

`find` muestra la función, la ruta y el comando para verificarla. `lesson` acepta nombre o número y muestra la salida del programa después de comprobar el código, las pruebas y las dos guías. La salida conserva el idioma del ejemplo. En la lección 26 verás `0 ms -> ready` y `300 ms -> timeout`. Los recorridos `examples`, `advanced` y `all` muestran totales. Solo ejecuta ejemplos de una copia de confianza.

El ejecutable usa los archivos del repositorio. Vuelve a compilarlo al cambiar el CLI. `-V` muestra la versión de BFA y, si puede leer y validar el catálogo, cuenta las lecciones y frases e indica la versión de Blood prevista. `-h` muestra la ayuda. Los comandos de consulta y verificación comparten el JSON del verificador original. `--version --json` y `--help --json` incluyen `bfa_version` y los campos informativos `catalog` y `help`.

La ayuda y la versión dibujan la A de Auhely con fondos de celda para que el espaciado entre líneas no corte el logo. En terminales compatibles, el coral destaca los comandos y el gris claro identifica rutas y versiones. Con `NO_COLOR=1` el logo usa bloques Unicode. El pie de la ayuda de texto incluye la firma de Auhely Labs y la dirección del repositorio.

Las salidas redirigidas y el JSON omiten el dibujo y los colores. Los errores de texto van a `stderr`. Al añadir `--json` al final, los errores se devuelven en `stdout`. El idioma de la interfaz deja intactos los datos JSON de búsqueda y verificación.

## Dos recorridos y un catálogo

Las [lecciones 01–20](../README.es.md) parten de la raíz. Las [lecciones 21–40](../advanced/README.es.md) usan paquetes independientes. Cada entrada indica el directorio de trabajo. Revisa `package.blood` antes de compilar código nativo. Si hay un archivo `package.lock`, ejecuta primero `blood pkg fetch --frozen` en esa carpeta.

Consulta [deadline](../advanced/deadline/main.blood) para un plazo límite, [inventory](../advanced/inventory/main.blood) para SQLite en memoria o [modelcheck](../advanced/modelcheck/main.blood) para una regla que debe cumplirse en todos los estados alcanzables.

## Verifica el catálogo

Ejecuta el [verificador en Blood](check.blood) desde la raíz de una copia de confianza. El primer comando recorre las dos rutas. Los otros dos permiten elegir una.

```sh
blood run agents/check.blood
blood run agents/check.blood -- examples
blood run agents/check.blood -- advanced
```

El verificador contrasta el catálogo con ambas carpetas antes de ejecutar los paquetes elegidos. Descarga las dependencias fijadas, comprueba los nombres de las funciones, ejecuta las pruebas sin reutilizar resultados y compara la salida de cada programa con ambas guías. Si encuentra una diferencia, se detiene con un código de error. La ventana opcional, la conexión real a Redis y la compilación Wasm se comprueban por separado.

## JSON para agentes

Añade `--json` al final del comando desde la raíz. El primer comando busca en el catálogo local. El segundo prueba la lección y compara la salida con ambas guías.

```sh
blood run agents/check.blood -- find race_ok --json
blood run agents/check.blood -- lesson replicas --json
```

El CLI escribe un único objeto JSON en `stdout`. Lee `schema_version` (1), `command`, `ok`, `blood_version` (versión del catálogo), `results` y `error`. Cada resultado incluye el número de lección, el paquete, la función, el archivo, el directorio de trabajo, los conceptos y la tarea en ambos idiomas.

| Resultado | Cómo interpretarlo |
| --- | --- |
| `verified: null` | La búsqueda no ejecutó el ejemplo. `tests` y `output` son `null`. |
| `verified: true` | Se comprobó el símbolo, pasaron las pruebas y la salida coincidió con las dos guías. |
| `verified: false` | Se intentó verificar la lección y falló un paso. Los campos `tests` y `output` conservan los datos disponibles. |

Busca `results[0].package` después de comprobar que hay resultados. Pasa ese nombre a `lesson` como argumento independiente. Una búsqueda sin coincidencias devuelve `ok: true` y `results: []`. Para verificar todo el catálogo o una ruta, usa `all`, `examples` o `advanced` con `--json`. La verificación se detiene en el primer fallo.

El código de salida es 0 si el comando termina bien y 1 si el verificador detecta un error. En ese caso, lee `error.code`, `error.message` y `error.failed_tests` (nombres que Blood identificó como fallidos). Por ejemplo, `tests_failed` indica un problema en las pruebas y `guide_mismatch` señala una diferencia en una guía. Si el compilador no logra iniciar el CLI, consulta `stderr`.

Si recibes `native_link_failed`, Blood no pudo enlazar la prueba nativa y no llegó a ejecutarla. En Linux, BFA intenta una compilación de diagnóstico en una carpeta temporal sin ejecutar la lección. Si Blood identifica una cabecera del sistema rechazada, el mensaje incluye la ruta y su destino. Comprueba `tests.refused` y `tests.executed`. El resultado conserva `verified: false` y `output: null`.

### Consultar la guía de Blood en 0.4.1

```sh
bfa explain race_ok --json
bfa explain "first success" --json
```

`explain` consulta `blood guide list --json` y lee cada tema del compilador compatible con el catálogo. Busca la frase literal dentro de cada línea sin distinguir mayúsculas. Los signos como `?` y `.*` se buscan tal cual. La respuesta puede ser extensa. Usa un término específico para limitarla.

Para un identificador, usa `bfa explain --exact race --json`. Una línea con solo `race_ok` o `--trace` queda fuera. Si la línea contiene también `race`, se muestra completa y `occurrences` cuenta solo el identificador solicitado. La comparación ignora mayúsculas. Usa la búsqueda literal para frases, rutas con puntos y puntuación.

- `blood_version` identifica la versión consultada y `topics_searched` cuenta los temas leídos. Cada entrada de `matches` conserva el tema, la línea desde 1, su texto original y el número de apariciones sin solapamiento. `--lang es` conserva el idioma original de Blood.
- `lessons` incluye una vez cada ejemplo relacionado por el catálogo. Con `--exact` solo se buscan identificadores completos en el paquete, la función y los conceptos. En el modo literal, las palabras se comparan completas con paquete, función, conceptos, intenciones y frases. Para varias palabras se busca la frase literal. Cada lección contiene la ruta, todo el código en `code` y los nombres de las pruebas en `test_names`. El comando no ejecuta los ejemplos. `verified` queda en `null`.
- Comprueba `ok` antes de usar los datos. Las dos listas son independientes. Una búsqueda en español puede encontrar ejemplos aunque `matches` esté vacío. Si falla una guía, el comando devuelve un error y descarta los resultados parciales.

Con `race_ok`, consulta la línea de `concurrency` y las cuatro pruebas de `replicas`. Para ejecutarlas usa `bfa lesson replicas --json`.

### Consultas con menos contexto en 0.4.1

- `bfa show --code search --json` entrega el código completo con sus pruebas, número de lección, paquete, versión de Blood y `verified: null`. Para leer ambas guías y los nombres de pruebas por separado, quita `--code`.
- `bfa explain --brief --exact race --json` devuelve las primeras tres líneas coincidentes como máximo y hasta tres nombres de paquetes en `packages`, en el orden original. `omitted_matches` cuenta líneas omitidas, no apariciones dentro de una línea. `omitted_lessons` cuenta paquetes omitidos. Para frases, quita `--exact`. Para obtener todas las coincidencias y el código, quita `--brief`.

Ambas opciones requieren JSON. Comprueba la ayuda antes de usarlas en otras versiones. Ninguna ejecuta las lecciones.

### Resumen para agentes en 0.4.1

`bfa all --summary --json` ejecuta las mismas comprobaciones que `bfa all --json`. Devuelve un solo objeto sin la lista `results` ni las salidas individuales. El modo completo conserva su formato.

- `lessons` cuenta el total del catálogo (`total`), las lecciones verificadas (`verified`), las fallidas (`failed`) y las que aún no empezaron (`pending`). Si el catálogo no se pudo validar, `total` y `pending` son `null`.
- `tests` suma los informes recibidos en `executed`, `passed`, `failed`, `skipped` y `refused`. Una lección puede fallar aunque todas sus pruebas pasen si la salida difiere de una guía.
- `first_failure` indica `lesson` y `package` de la primera lección fallida. Vale `null` si todo pasó o si el error ocurrió antes de iniciar una lección. Para investigar, pasa el paquete como argumento independiente a `bfa lesson <package> --json`.

## Busca por intención

Desde la raíz, `find` busca en el [catálogo JSON](index.json) sin ejecutar lecciones ni descargar sus dependencias. Puedes describir lo que quieres hacer aunque desconozcas el nombre de la función.

```sh
blood run agents/check.blood -- find "¿Cómo puedo obtener la primera respuesta válida?" --json
blood run agents/check.blood -- find "cancelar una petición lenta"
```

La primera consulta encuentra `replicas.first_success` (20). Úsala cuando el primer servidor que responde puede fallar. La segunda encuentra `deadline.fetch` (26), que limita cuánto espera una solicitud.

La búsqueda es local e ignora mayúsculas y acentos de las vocales. Una frase completa de varias palabras en `aliases` tiene prioridad sobre coincidencias parciales de los campos originales. Por ejemplo, «llamar a una función de C» encuentra `cbridge` aunque la letra C aparezca en otras lecciones.

Si los campos originales no dan resultados, `find` busca palabras completas en esos campos y en las frases en inglés y español. Omite palabras frecuentes como «cómo» y «la». Conserva los términos desconocidos, así que «primer servidor de correo disponible» no sugiere el ejemplo de réplicas. Si una pregunta no obtiene resultados, prueba con un concepto más corto.

También puedes combinar términos del paquete, función, tarea y conceptos.

```sh
blood run agents/check.blood -- find respuesta valida
```

También puedes buscar `race_ok` o `first_success`. Los resultados siguen el orden de las lecciones. Una consulta sin coincidencias devuelve `No matches / Sin resultados`.

```text
20  replicas.first_success  ·  First success  /  Primera respuesta válida
    examples/replicas/main.blood
    EN  examples/replicas/README.md    ES  examples/replicas/README.es.md
    blood run agents/check.blood -- lesson replicas
```

Para verificar solo ese paquete, copia el último comando o usa `blood run agents/check.blood -- lesson 20`. El verificador revisa la estructura del catálogo completo antes de ejecutar el paquete elegido. Un número o nombre desconocido produce un error. Para automatizar consultas, usa el nombre estable del paquete.

1. Abre `source` y localiza `function`. Tanto `source` como `cwd` parten de la raíz del repositorio.
2. Lee las pruebas y revisa los comandos `verify` y `run` antes de ejecutarlos desde `cwd`.
3. Indica la versión, la función, el resultado observado y qué queda por probar. Si no hay coincidencias, explica qué falta y consulta `blood guide`.

## Ejemplo de consulta

> El servidor principal falla en 5 ms y el respaldo responde bien en 25 ms. ¿Cómo conservo la respuesta válida?

El catálogo apunta a [replicas.first_success](../examples/replicas/main.blood). Desde la raíz, ejecuta el ejemplo y compara las dos estrategias.

```sh
blood --version
blood map --sig 'replicas.*'
blood test replicas
blood run replicas.main
```

La línea `Fast failure:  race=error  race_ok=backup` muestra que `race_ok` acepta la respuesta del respaldo. Si ambos servidores fallan, las dos estrategias devuelven un error. Los tiempos son simulados. Si necesitas un plazo límite, consulta `blood guide concurrency` y prueba ese requisito por separado.

[Tabla bilingüe](README.md) · [Patrones](patterns.md) · [Errores frecuentes](pitfalls.md) · [Reglas del repositorio](../AGENTS.md)
