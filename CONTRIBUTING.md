# Contributing · Cómo participar

## English

Start with a question someone can answer by running a small program. You can suggest it in English or Spanish. Please include an input and the output you expect.

To add a lesson, copy `examples/hello/` into a new folder with a short, stable name. Update the package name, entry point and namespace. Use synthetic data, add a test for the main idea and include a change the reader can try. Keep both READMEs next to the shared source. Add links to both indexes.

Run `blood check`, `blood test` and `blood run hello.main` from the root, replacing `hello` with your package name. Compare the actual output with both guides. Mention the Blood version you used.

## Español

Empieza con una pregunta que se pueda contestar ejecutando un programa pequeño. Puedes proponerla en inglés o español. Incluye una entrada y el resultado que esperas.

Para añadir una lección, copia `examples/hello/` a una carpeta nueva con un nombre breve y estable. Ajusta el nombre del paquete, el punto de entrada y el espacio de nombres. Usa datos sintéticos, prueba la idea principal y deja un cambio que el lector pueda intentar. Guarda ambas guías junto al código compartido. Enlaza la lección desde los dos índices.

Ejecuta `blood check`, `blood test` y `blood run hello.main` desde la raíz, sustituyendo `hello` por el nombre del paquete. Compara la salida real con ambas guías. Indica qué versión de Blood usaste.

## Blood for Agents

Add each lesson to [the task catalog](agents/index.json). Keep package IDs unique, include both intents and verify the source symbol with `blood map --sig 'hello.*'` using the new package name. Follow the [agent guide](agents/README.md) to test the commands from the declared directory.

For a lesson with a checked-in `package.lock`, set `"locked": true` in its catalog entry so `./bfa doctor` can report a missing lockfile. With the package cache ready, run `./bfa doctor --json`. In a disposable checkout, remove one lockfile and check that `dependencies.failed` names the affected lesson.

Añade cada lección al [catálogo](agents/index.json) con un identificador único y la tarea en ambos idiomas. Comprueba el símbolo con `blood map --sig 'hello.*'` usando el nombre del paquete nuevo. Verifica los comandos desde la carpeta indicada según la [guía](agents/README.es.md).

### Advanced packages · Paquetes avanzados

Keep advanced examples in standalone directories under `advanced/`. Document prerequisites in both guides, check in the dependency lockfile when present, and use a noninteractive default entry point. Keep live services optional. From the root, run `blood run agents/check.blood -- advanced` with Blood 0.0.22.

Los ejemplos avanzados viven en carpetas independientes dentro de `advanced/`. Documenta los requisitos en ambos idiomas, incluye el archivo de bloqueo de dependencias cuando exista y ofrece una entrada predeterminada sin interacción. Los servicios externos son opcionales. Desde la raíz, ejecuta `blood run agents/check.blood -- advanced` con Blood 0.0.22.

### Verifier · Verificador

Add short search phrases to the lesson's `aliases` in `agents/index.json`. Include both English and Spanish and describe behavior that the example demonstrates. Test each phrase with `find` and include a nearby task that should have no matches.

Añade frases breves en español e inglés al campo `aliases` de la lección en `agents/index.json`. Describe comportamientos que demuestre el ejemplo. Prueba cada frase con `find` e incluye una tarea parecida que deba quedar sin resultados.

Keep the catalog in lesson order so the numbers match both indexes. From the root, check your lesson with `blood run agents/check.blood -- lesson hello`, replacing `hello` with its package name. Try `blood run agents/check.blood -- find greeting` with a term from your lesson in each language.

Mantén el catálogo en el orden de las lecciones para que la numeración coincida con ambos índices. Desde la raíz, prueba tu lección con `blood run agents/check.blood -- lesson hello`, sustituyendo `hello` por el nombre del paquete. Prueba `blood run agents/check.blood -- find saludo` con un término de tu lección en cada idioma.

Use Blood for tooling. Keep other languages limited to interoperability lessons. To test the verifier itself, run `blood test verifier` inside `agents/`.

Usa Blood para las herramientas del proyecto. Reserva los demás lenguajes para lecciones de interoperabilidad. Para probar el propio verificador, ejecuta `blood test verifier` dentro de `agents/`.

### Installer · Instalador

[Linux · Docker](docs/linux.md) · [macOS · Signing and notarization / Firma y notarización](docs/macos-distribution.md)

Build the native installer from the repository root with Blood 0.0.22 on the target system. The build stages the [installer sources](installer/bootstrap.blood) and the lesson payload in a temporary package, runs check, lint and tests, then writes a single executable. Verify any compiler version change against the [official checksums](https://github.com/anomalyco/blood/releases/download/v0.0.22/SHA256SUMS.txt) before updating the pinned values.

Compila el instalador nativo desde la raíz con Blood 0.0.22 en el sistema de destino. La compilación reúne el [código del instalador](installer/bootstrap.blood) y las lecciones en un paquete temporal, ejecuta check, lint y las pruebas, y genera un único ejecutable. Si cambia la versión del compilador, revisa las [sumas oficiales](https://github.com/anomalyco/blood/releases/download/v0.0.22/SHA256SUMS.txt) antes de actualizar los valores fijados.

```sh
blood run install.blood -- --build-native
(
  set -e
  sandbox="$(mktemp -d)"
  echo "$sandbox"
  cp ./bfa-install "$sandbox/"
  cd "$sandbox"
  mkdir "new user"
  export HOME="$PWD/new user"
  export PATH="$HOME/.local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
  unset BLOOD_HOME
  ./bfa-install --yes
  bfa all --json
  ./bfa-install </dev/null
  ./bfa-install --uninstall
  test ! -L "$HOME/.local/bin/bfa"
)
```

In a second fresh home, decline the download and check that no command appears. In a disposable checkout, change one digit of the platform checksum, rebuild and confirm that installation fails before extraction.

Con otro directorio personal vacío, rechaza la descarga y comprueba que no se crea el comando. En una copia desechable, cambia un dígito de la suma de tu plataforma, recompila y comprueba que se rechaza el archivo antes de extraerlo.

If a lesson needs additional files, include them in `copy_lessons` in [install.blood](install.blood). Test the installation with a fresh home directory so that a warm package cache cannot hide a missing dependency. Run these commands from the repository root with Blood on an absolute `PATH` entry.

Si una lección necesita archivos adicionales, inclúyelos en `copy_lessons` en [install.blood](install.blood). Prueba la instalación con un directorio personal nuevo para que la caché de paquetes no oculte dependencias ausentes. Ejecuta estos comandos desde la raíz del repositorio con una ruta absoluta a Blood en el `PATH`.

```sh
(
  set -e
  HOME="$(mktemp -d)"
  export HOME
  export PATH="$HOME/.local/bin:$PATH"
  echo "$HOME"
  blood run install.blood
  (cd "$HOME" && bfa --version && bfa all --json)
  blood run install.blood -- --uninstall
  test ! -L "$HOME/.local/bin/bfa"
)
```

The temporary directory retains the installation and caches for inspection. Remove it after review.

El directorio temporal conserva la instalación y las cachés para inspeccionarlas. Elimínalo cuando termines la revisión.

## BFA compiler manifest · Manifiesto del compilador

Build the native installer from the exact sources, catalog and frozen lockfiles tested for the target release. Check its compiler hashes against the official Blood checksums. Generate the release asset locally, replacing the example version with the BFA tag without the leading `v`.

Compila el instalador nativo con las fuentes, el catálogo y los bloqueos congelados que probaste para esa versión. Contrasta las huellas con las sumas oficiales de Blood. Genera el archivo localmente sustituyendo el ejemplo por la versión de BFA sin la `v` inicial.

```sh
blood run install.blood -- --build-native
./bfa-install --manifest 0.4.0 > bfa-blood.json
```

Attach `bfa-blood.json` to that BFA release alongside the source archive. GitHub must expose a SHA-256 digest for each. To offer a later compiler for the same BFA, retest that exact CLI and unchanged lessons against the new compiler, catalog version and frozen lockfiles, then replace only the manifest asset on the same tag. Keep the original source archive. If release assets cannot be replaced, use a new BFA release. An absent or invalid manifest blocks activation.

Adjunta `bfa-blood.json` a esa versión de BFA junto con el archivo de fuentes. GitHub debe ofrecer el SHA-256 de cada archivo. Para ofrecer otro compilador con el mismo BFA, prueba ese mismo CLI y las mismas lecciones con el nuevo Blood, la versión del catálogo y los bloqueos congelados. Sustituye solo el manifiesto de esa etiqueta y conserva el archivo de fuentes original. Si la publicación impide sustituir archivos, prepara una nueva versión de BFA. La falta de un manifiesto válido impide la activación.
