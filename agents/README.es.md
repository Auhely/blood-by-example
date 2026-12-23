# Blood for Agents (BFA)

[English](README.md) · **Español** · [Lecciones](../README.es.md) · [Contribuir](../CONTRIBUTING.md)

BFA organiza el código de Blood by Example por tarea. Los ejemplos se probaron con Blood 0.0.19. Sus funciones internas sirven como referencia para adaptar el patrón a otro proyecto.

## Dos recorridos y un catálogo

Las [lecciones 01–20](../README.es.md) parten de la raíz. Las [lecciones 21–40](../advanced/README.es.md) usan paquetes independientes. Cada entrada indica el directorio de trabajo. Revisa `package.blood` antes de compilar código nativo. Si hay un archivo `package.lock`, ejecuta primero `blood pkg fetch --frozen` en esa carpeta.

Consulta [deadline](../advanced/deadline/main.blood) para un plazo límite, [inventory](../advanced/inventory/main.blood) para SQLite en memoria o [modelcheck](../advanced/modelcheck/main.blood) para una regla que debe cumplirse en todos los estados alcanzables.

En una copia de confianza, `python3 agents/check.py` usa Python 3.9+ y Blood para validar símbolos, pruebas y salidas. Añade `examples` o `advanced` para limitar el recorrido. La ventana opcional, la conexión real a Redis y la compilación Wasm se comprueban por separado.

## Busca por intención

Abre el [catálogo JSON](index.json). Busca el objetivo en `intent_es` o `intent`, o un término en `concepts`. Si tienes jq puedes probar esta consulta desde la raíz.

```sh
jq '.examples[] | select(.concepts | index("race_ok"))' agents/index.json
```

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
