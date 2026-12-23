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

Añade cada lección al [catálogo](agents/index.json) con un identificador único y la tarea en ambos idiomas. Comprueba el símbolo con `blood map --sig 'hello.*'` usando el nombre del paquete nuevo. Verifica los comandos desde la carpeta indicada según la [guía](agents/README.es.md).

### Advanced packages · Paquetes avanzados

Keep advanced examples in standalone directories under `advanced/`. Document prerequisites in both guides, check in the dependency lockfile when present, and use a noninteractive default entry point. Keep live services optional. From the root, run `blood run agents/check.blood -- advanced` with Blood 0.0.19.

Los ejemplos avanzados viven en carpetas independientes dentro de `advanced/`. Documenta los requisitos en ambos idiomas, incluye el archivo de bloqueo de dependencias cuando exista y ofrece una entrada predeterminada sin interacción. Los servicios externos son opcionales. Desde la raíz, ejecuta `blood run agents/check.blood -- advanced` con Blood 0.0.19.

### Verifier · Verificador

Keep the catalog in lesson order so the numbers match both indexes. From the root, check your lesson with `blood run agents/check.blood -- lesson hello`, replacing `hello` with its package name. Try `blood run agents/check.blood -- find greeting` with a term from your lesson in each language.

Mantén el catálogo en el orden de las lecciones para que la numeración coincida con ambos índices. Desde la raíz, prueba tu lección con `blood run agents/check.blood -- lesson hello`, sustituyendo `hello` por el nombre del paquete. Prueba `blood run agents/check.blood -- find saludo` con un término de tu lección en cada idioma.

Use Blood for tooling. Keep other languages limited to interoperability lessons. To test the verifier itself, run `blood test verifier` inside `agents/`.

Usa Blood para las herramientas del proyecto. Reserva los demás lenguajes para lecciones de interoperabilidad. Para probar el propio verificador, ejecuta `blood test verifier` dentro de `agents/`.
