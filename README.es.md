# Blood by Example

[English](README.md) · **Español**

Aprende [Blood](https://github.com/anomalyco/blood) con 40 ejemplos ejecutables de [Auhely Labs](https://github.com/Auhely). Predice la salida, ejecuta el código y cambia una cosa. Cada lección incluye pruebas y un reto.

**[01–20 · Empieza aquí](examples/hello/README.es.md)** · **[21–40 · Ejemplos avanzados](advanced/README.es.md)**

**[Blood for Agents](agents/README.es.md)** · [Buscar código por tarea](agents/index.json) · [Diagnosticar errores](agents/pitfalls.md) · [Novedades de BFA](CHANGELOG.md)

## Ejecuta tu primer ejemplo

Usa [Blood 0.0.22](https://github.com/anomalyco/blood/releases/tag/v0.0.22) en el PATH. Blood está en prealfa y otras versiones pueden comportarse de forma distinta.

```sh
git clone https://github.com/Auhely/blood-by-example.git
cd blood-by-example
blood --version
blood run hello.main
blood test hello
```

Verás `Hello, Barranquilla!` y una prueba superada. Ejecuta las lecciones 01–20 desde esta carpeta. Las lecciones 21–40 tienen cada una su propia carpeta de paquete.

## Busca y prueba una lección

Descarga [Blood for Agents v0.4.0](https://github.com/Auhely/blood-by-example/releases/tag/v0.4.0). En Linux, [elige el instalador nativo](agents/README.es.md#instala-el-comando-bfa) para ARM64 o AMD64. Incluye las lecciones y puede descargar Blood si te falta. En Mac con Apple Silicon usa el paquete de fuentes y las herramientas de línea de comandos de Xcode.

Si usas v0.2.0, vuelve a instalar para obtener el comando `update`. Para instalar v0.4.0 desde una copia de confianza con Blood 0.0.22 en el PATH, ejecuta lo siguiente desde la raíz.

```sh
blood run install.blood
export PATH="$HOME/.local/bin:$PATH"
bfa
bfa --lang es doctor
bfa --lang es find "cancelar una petición lenta"
bfa --lang es lesson deadline
```

Con `~/.local/bin` en el `PATH`, puedes usar `bfa` desde cualquier carpeta. También puedes ejecutar el verificador directamente desde la raíz del repositorio.

Para consultar existencias en memoria, busca la tarea en español o inglés.

```sh
blood run agents/check.blood -- find inventario sqlite
```

Encontrarás la [lección 34](advanced/inventory/README.es.md) y su función `inventory.available`. Para ejecutar sus pruebas y comparar la salida con ambas guías, usa el número o el nombre del paquete.

```sh
blood run agents/check.blood -- lesson 34
```

`lesson inventory` selecciona el mismo ejemplo. La búsqueda es local. Al verificar una lección con dependencias, la primera descarga requiere red.

## Primeros programas

| # | Lección | Concepto |
| --- | --- | --- |
| 01 | [¿A quién saludamos?](examples/hello/README.es.md) | Funciones y cadenas |
| 02 | [¿Cuánto duran 125 segundos?](examples/duration/README.es.md) | Tuplas y división |
| 03 | [¿100 ms es rápido o lento?](examples/latency/README.es.md) | Condiciones y límites |
| 04 | [¿Puedes entrar a la hora de cierre?](examples/hours/README.es.md) | Lógica booleana |

## Bucles y colecciones

| # | Lección | Concepto |
| --- | --- | --- |
| 05 | [¿Cuándo dejamos de reintentar?](examples/retries/README.es.md) | Bucles y `break` |
| 06 | [¿Qué etiquetas están vacías?](examples/labels/README.es.md) | Cadenas y `continue` |
| 07 | [¿Qué trabajos quedan pendientes?](examples/queue/README.es.md) | Vectores y filtros |
| 08 | [¿Por qué 202 alertas corresponden a 200 equipos?](examples/devices/README.es.md) | Mapas y claves únicas |

## Modelado de datos y propiedad

| # | Lección | Concepto |
| --- | --- | --- |
| 09 | [¿Qué prioridad recibe un ticket nuevo?](examples/tickets/README.es.md) | Valores por defecto en estructuras |
| 10 | [¿Ya llegó el paquete?](examples/states/README.es.md) | Enumeraciones y `match` |
| 11 | [¿Podemos conservar el borrador original?](examples/copy/README.es.md) | Propiedad y `clone` |
| 12 | [¿Cuántos mensajes marcamos como leídos?](examples/unread/README.es.md) | Préstamos mutables |

## Datos ausentes, errores y archivos

| # | Lección | Concepto |
| --- | --- | --- |
| 13 | [¿Está libre el puesto cero o no hay cupo?](examples/search/README.es.md) | `Option` y retorno anticipado |
| 14 | [¿Una cantidad vacía equivale a cero?](examples/quantities/README.es.md) | Errores tipados y `catch` |
| 15 | [¿Qué pasa al llegar al 101 por ciento?](examples/percent/README.es.md) | Tipos refinados |
| 16 | [¿Cómo probamos un archivo sin tocar el disco?](examples/pagesize/README.es.md) | Efectos y `MemFs` |

## JSON, relojes y concurrencia

| # | Lección | Concepto |
| --- | --- | --- |
| 17 | [¿Qué conserva una lectura al pasar por JSON?](examples/readings/README.es.md) | JSON y `@derive` |
| 18 | [¿El plazo vence justo al llegar la hora?](examples/clock/README.es.md) | Relojes fijos |
| 19 | [¿Qué resultado va primero si necesitamos ambos?](examples/parallel/README.es.md) | Tareas concurrentes con `all` |
| 20 | [¿Y si falla el servidor más rápido?](examples/replicas/README.es.md) | `race` y `race_ok` |

## Ejemplos avanzados · 21–40

Cada ejemplo avanzado es un paquete independiente. [Consulta el índice avanzado](advanced/README.es.md) para ver los requisitos y la lista completa.

- [21–25 · Tipos, servicios y pruebas](advanced/hotkey/README.es.md)
- [26–30 · Planificación y tolerancia a fallos](advanced/deadline/README.es.md)
- [31–35 · Protocolos de red y datos](advanced/healthcheck/README.es.md)
- [36–40 · Interfaces, interoperabilidad y verificación](advanced/panel/README.es.md)

## Comprueba tu trabajo

Ejecuta `blood check` y `blood test` en la raíz para las lecciones 01–20. Sigue cada lección avanzada desde su carpeta. Para verificar ambos recorridos con Blood, ejecuta `blood run agents/check.blood` en la raíz. Descarga las dependencias fijadas y ejecuta los programas, incluida una petición HTTP local y una función en C. Probado en macOS arm64.

[Aporta una lección](CONTRIBUTING.md) · [Ejemplos oficiales](https://github.com/anomalyco/blood/tree/v0.0.22/examples) · [Licencia MIT](LICENSE)
