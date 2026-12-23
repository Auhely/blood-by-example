# 37 · Crear un interruptor de escritorio nativo

[English](README.md) · **Español** · [Lecciones avanzadas](../README.es.md)

¿Podemos usar la misma transición de estado en la ventana y en una prueba?

Lee [el programa](main.blood) y [el manifiesto](package.blood). Predice la salida y empieza desde la raíz del repositorio.

La primera descarga obtiene las dependencias fijadas en [package.lock](package.lock).

```sh
cd advanced/desktop
blood pkg fetch --frozen
blood check
blood test desktop
blood run desktop.main
```

### Salida del programa

```text
Alerts enabled: true
```

### Cómo funciona

`draw` dibuja un interruptor. El manejador llama a `toggle` en cada clic. `desktop.main` ejecuta esa transición sin abrir una ventana y `desktop.window` inicia la interfaz nativa. Ambas rutas usan el mismo estado.

### Abre la ventana

Desde la carpeta de la lección, con sesión gráfica y herramientas de compilación nativa, ejecuta lo siguiente. Cambia dos veces el interruptor Alerts y cierra la ventana.

```sh
blood build desktop.window -o ./alerts-demo
./alerts-demo
```

### Pruébalo

Llama dos veces a `toggle` en `main` y compara la salida con el estado después de dos clics en la ventana.

[← Anterior](../panel/README.es.md) · [Índice](../README.es.md) · [Siguiente →](../wasmcalc/README.es.md)
