# Blood for Agents · Changelog

## v0.4.1

- Use Blood 0.0.23 and refresh the six dependency locks. Keep the package cache available across staged updates from 0.4.0 and offline rollback.
- Actualiza Blood a 0.0.23 y los seis archivos de bloqueo. Conserva la caché de paquetes al actualizar desde 0.4.0 y volver a la versión anterior sin red.

## v0.4.0

- Use Blood 0.0.22 with six updated locks. On Debian 13, doctor keeps the header warning for older or unknown compilers.
- Usa Blood 0.0.22 con seis bloqueos actualizados. En Debian 13, doctor conserva el aviso de cabecera para versiones anteriores o desconocidas.
- Explore the compiler guide with `explain --exact --brief`. Use `find --suggest`, `show --code` and `all --summary` with JSON. See the [optional agent skill](skills/bfa/SKILL.md).
- Consulta la guía del compilador con `explain --exact --brief`. Usa `find --suggest`, `show --code` y `all --summary` con JSON. Consulta la [skill opcional](skills/bfa/SKILL.md).

## v0.3.0 · 2026-12-23

- Use Blood 0.0.20 with six updated lockfiles. Use `bfa update` for both components or `bfa update --blood` for the private compiler alone.
- Usa Blood 0.0.20 con seis archivos de bloqueo actualizados. Usa `bfa update` para ambos componentes o `bfa update --blood` para el compilador privado.

- [Find and read lessons](agents/README.md#find-and-read-lessons). Search equivalent phrases, inspect a lesson with `show`, and check for updates with `update --check`. Installed builds can update and roll back.
- [Busca y lee lecciones](agents/README.es.md#buscar-y-leer-lecciones). Busca frases equivalentes, lee una lección con `show` y consulta versiones con `update --check`. Las copias instaladas permiten actualizar y volver a la versión anterior.

## v0.2.0

[Install BFA](agents/README.md#install-the-bfa-command) · [Instala BFA](agents/README.es.md#instala-el-comando-bfa)

- Run `bfa` from any directory. Use `--help`, `--version` or `--lang es`. The Linux installer can download a private, checksum-verified copy of Blood 0.0.19 with permission. Apple Silicon users can install from source.
- Search 40 lessons with 277 English and Spanish phrases. Try `bfa find "first successful response"` and `bfa lesson replicas`. The CLI shows the captured output and checks both guides.
- Run `bfa doctor` to check tools and locked dependencies offline. Add `--json` for automation. Search and verification retain their v1 JSON and the original verifier remains available.
- On Debian 13, Blood can reject a system header when linking lesson 37. BFA reports `native_link_failed`. See the [Linux notes](docs/linux.md).

- Ejecuta `bfa` desde cualquier carpeta. Usa `--help`, `--version` o `--lang es`. El instalador de Linux puede descargar una copia privada de Blood 0.0.19 con tu permiso y comprobar su SHA-256. En Apple Silicon puedes instalar desde fuentes.
- Busca entre 40 lecciones con 277 frases en español e inglés. Prueba `bfa --lang es find "primer servidor disponible"` y `bfa --lang es lesson replicas`. El CLI muestra la salida y comprueba ambas guías.
- Usa `bfa --lang es doctor` para comprobar las herramientas y las dependencias sin conexión. Añade `--json` para automatizar el diagnóstico. La búsqueda y verificación conservan su JSON v1 y el verificador original sigue disponible.
- En Debian 13, Blood puede rechazar una cabecera al enlazar la lección 37. BFA identifica el error como `native_link_failed`. Consulta las [notas para Linux](docs/linux.md).

## v0.1.0

[English guide](agents/README.md) · [Guía en español](agents/README.es.md)

The first release of the Blood for Agents CLI ships with Blood by Example. It supports Blood 0.0.19 and uses the Blood standard library.

- Search 40 lessons in English or Spanish with `find`. Look up a package, function, task or concept without running the example.
- Verify one lesson by name or number with `lesson`, or check a full track with `examples`, `advanced` or `all`.
- Append `--json` to receive one schema v1 object with structured errors, test counts and program output when available. Search leaves `verified` at `null`. Only a completed verification can set it to `true`.
- Keep the existing text interface by omitting `--json`.

La primera versión del CLI de Blood for Agents forma parte de Blood by Example. Usa la biblioteca estándar de Blood 0.0.19.

- Busca en 40 lecciones en español o inglés con `find`. Consulta un paquete, función, tarea o concepto sin ejecutar el ejemplo.
- Verifica una lección por nombre o número con `lesson`, o comprueba un recorrido con `examples`, `advanced` o `all`.
- Añade `--json` para obtener un objeto con esquema v1, errores estructurados, resultados de las pruebas y salida del programa cuando estén disponibles. La búsqueda deja `verified` en `null`. Solo una verificación completa puede devolver `true`.
- Omite `--json` para conservar la interfaz de texto.
