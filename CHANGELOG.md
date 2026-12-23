# Blood for Agents · Changelog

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
