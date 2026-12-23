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

Keep advanced examples in standalone directories under `advanced/`. Document prerequisites in both guides, check in the dependency lockfile when present, and use a noninteractive default entry point. Keep live services optional. From the root, run `python3 agents/check.py advanced` with Python 3.9+ and Blood 0.0.19.

Los ejemplos avanzados viven en carpetas independientes dentro de `advanced/`. Documenta los requisitos en ambos idiomas, incluye el archivo de bloqueo de dependencias cuando exista y ofrece una entrada predeterminada sin interacción. Los servicios externos son opcionales. Desde la raíz, ejecuta `python3 agents/check.py advanced` con Python 3.9+ y Blood 0.0.19.
