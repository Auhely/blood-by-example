# Blood for Agents (BFA)

[English](README.md) · **Español** · [Lecciones](../README.es.md) · [Contribuir](../CONTRIBUTING.md)

BFA organiza el código de Blood by Example por tarea. Los ejemplos se probaron con Blood 0.0.19. Sus funciones internas sirven como referencia para adaptar el patrón a otro proyecto.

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

## Busca por intención

Desde la raíz, `find` busca en el [catálogo JSON](index.json) sin ejecutar lecciones ni descargar sus dependencias. Cada término debe aparecer en el nombre del paquete, la función, una tarea o un concepto. Los términos pueden estar en campos distintos. Se ignoran las mayúsculas y los acentos de las vocales.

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
