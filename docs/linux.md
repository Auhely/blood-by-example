# BFA · Linux con Docker

Con BFA 0.4.1-dev y Blood 0.0.23 pasaron las 40 lecciones y las 65 pruebas en Ubuntu 24.04 y Debian 13, ARM64 y AMD64. AMD64 se ejecutó con QEMU 10.0.13. Esta prueba corresponde a la versión de desarrollo.

[English summary](#english-summary) · [Guía del CLI](../agents/README.es.md)

El instalador de BFA incluye el código de BFA, el catálogo y las lecciones. Hay que compilar un ejecutable para cada arquitectura. Usa un contenedor limpio para la instalación y conserva la salida de `bfa all --json`. Una instalación correcta solo comprueba la compilación de BFA y las dependencias bloqueadas. La verificación de cada lección es un paso posterior.

## Lección 37 con BFA 0.4.0-dev y Blood 0.0.22

El 24/12/2026, `bfa lesson 37 --json` verificó `desktop` en Ubuntu 24.04 y Debian 13, en ARM64 y en AMD64 bajo QEMU 10.0.13. En Debian 13, con Clang 19.1.7 y linux-libc-dev 6.12.122-1, `blood test --json desktop` también pasó con el motor nativo en ambas arquitecturas. Se ejecutó una prueba y no hubo rechazos. La prueba cambia el estado del interruptor sin abrir una ventana.

En BFA 0.4.0-dev, `doctor` avisa si `asm/errno.h` apunta a `/usr/lib/linux/uapi/` y detecta Blood anterior a 0.0.22 o no puede identificar su versión. Desde Blood 0.0.22 se omite ese aviso de ruta. La ausencia del aviso no verifica la lección. Para confirmar el resultado, ejecuta la lección y revisa `verified`, `tests.executed` y `tests.refused`. En esta prueba se mantuvieron las cabeceras originales.

## Entorno recomendado

Usa Ubuntu 24.04 con Clang 19. Para la copia de desarrollo con Blood 0.0.22 se probaron dos contenedores limpios sin Blood previo, uno ARM64 y otro AMD64 emulado con QEMU 10.0.13. En ambos, `bfa-install --yes` descargó el compilador oficial, comprobó su SHA-256 y mantuvo los seis archivos de bloqueo intactos. Pasaron `doctor`, `show 37`, `find race_ok` y `lesson replicas`.

El binario Linux AMD64 de Blood 0.0.22 requiere x86-64-v3. Si aparece `CPU ISA level is lower than required`, revisa el procesador que ve el contenedor con `/lib64/ld-linux-x86-64.so.2 --help`. En el ensayo sobre Apple Silicon, QEMU 7 ofrecía hasta v2. Los tiempos bajo emulación no representan el rendimiento de un equipo AMD64.

### Resultados anteriores con BFA v0.3.0

| Docker · Blood 0.0.20 | Instalación sin Blood previo | Lecciones verificadas | Pruebas |
| --- | --- | --- | --- |
| Ubuntu 24.04 ARM64 | Correcta | 40/40 | 65 aprobadas |
| Ubuntu 24.04 AMD64 con QEMU | Correcta | 40/40 | 65 aprobadas |
| Debian 13 ARM64 | Correcta | 39/40 | 64 aprobadas, 1 rechazada antes de ejecutar |
| Debian 13 AMD64 con QEMU | Correcta | 39/40 | 64 aprobadas, 1 rechazada antes de ejecutar |

En Debian, `bfa all` se detuvo en `desktop`. Para completar la matriz se verificaron las lecciones 38 a 40 individualmente. En Ubuntu, la salida de `bfa all --json` coincidió byte por byte con la de macOS ARM64. Estos resultados cubren la prueba de estado de la lección 37. Abrir una ventana requiere un entorno gráfico y dependencias adicionales.

## Repetir las pruebas

### 1. Construir como usuario sin privilegios

Desde la raíz de una copia de confianza en el contenedor de compilación, usa la versión de Blood del [catálogo](../agents/index.json) en el PATH.

```sh
uname -m
dpkg --print-architecture
blood --version
blood run install.blood -- --build-native
file ./bfa-install
sha256sum ./bfa-install
```

Comprueba que el ELF sea de la arquitectura esperada. Copia solo `bfa-install` al entorno de prueba. El instalador usa `/usr/bin/curl` y `/usr/bin/tar`. Blood usa Git para descargar paquetes y el compilador del sistema para el enlace nativo.

### 2. Probar en otro contenedor

Desde la carpeta del ejecutable Linux, elige `linux/arm64` o `linux/amd64` según el binario. La preparación de la imagen instala herramientas del sistema. La prueba se ejecuta como usuario `tester` sin Blood previo. El directorio del proyecto y la cuenta real quedan fuera del contenedor.

```sh
PLATFORM=linux/arm64
IMAGE=bfa-qa-${PLATFORM#linux/}
docker build --platform "$PLATFORM" -t "$IMAGE" - <<'DOCKERFILE'
FROM ubuntu:24.04
RUN apt-get update && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends ca-certificates curl git clang-19 lld-19 libc6-dev libsqlite3-dev jq file && useradd --create-home --uid 1010 tester
USER tester
WORKDIR /home/tester
ENV PATH="/home/tester/.local/bin:/usr/lib/llvm-19/bin:/usr/local/bin:/usr/bin:/bin"
DOCKERFILE
CONTAINER=$(docker create --platform "$PLATFORM" \
  "$IMAGE" sh -ec '
    test "$(id -u)" = 1010
    if command -v blood; then exit 1; fi
    uname -m
    dpkg --print-architecture
    file /tmp/bfa-install
    /tmp/bfa-install --yes
    cd /
    bfa --version
    bfa --lang es find "primer servidor disponible"
    bfa --lang es lesson deadline
    bfa all --json > /tmp/report.json || { cat /tmp/report.json; exit 1; }
    jq -e ".ok and (.results|length == 40) and all(.results[]; .verified) and ([.results[].tests.passed]|add == 65)" /tmp/report.json
    /tmp/bfa-install </dev/null
    /tmp/bfa-install --uninstall
    test ! -L "$HOME/.local/bin/bfa"
  ')
docker cp ./bfa-install "$CONTAINER:/tmp/bfa-install"
docker start --attach "$CONTAINER"
docker inspect --format '{{.State.ExitCode}}' "$CONTAINER"
docker rm "$CONTAINER"
```

### 3. Diagnosticar la lección 37 en Debian 13

En la prueba anterior con Blood 0.0.20 y `debian:trixie-slim`, el instalador completa los seis bloqueos. La prueba de `desktop` necesita enlazar el paquete externo `ui` incluso sin abrir una ventana. Blood 0.0.20 rechaza una cabecera porque su ruta resuelta queda fuera de las ubicaciones permitidas. En Ubuntu 24.04 el mismo archivo permanece en `/usr/include`.

```sh
readlink -f /usr/include/*-linux-gnu/asm/errno.h
bfa --lang es lesson 37
bfa lesson 37 --json
```

Si aparece `native_link_failed`, mira las rutas y los contadores. `executed=0`, `failed=0` y `refused=1` indican que la prueba no llegó a ejecutarse. BFA mantiene la verificación pendiente y devuelve 1. Usa la imagen Ubuntu probada para comprobar el recorrido completo. Conserva las cabeceras del sistema, los archivos de bloqueo y los controles de Blood.

## English summary

Build one Linux installer per architecture and verify the ELF with `file`. Run the standalone executable in a fresh, unprivileged Ubuntu 24.04 container with Clang 19 as shown above. A successful install checks the pinned dependencies. Use `bfa all --json` to verify all lessons. On Debian 13, Blood 0.0.20 can reject the resolved `asm/errno.h` path when linking the native UI test for lesson 37. Inspect `native_link_failed` and the refusal counters. With BFA 0.4.0-dev and Blood 0.0.22, lesson 37 passed on Debian 13 ARM64 and emulated AMD64 with the original system headers. The updated doctor skips the path warning for Blood 0.0.22 and later. Keep the compiler protections in place.
