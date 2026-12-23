# ¿A quién saludamos?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 01/20

El código menciona Barranquilla, Daniel y Ana. ¿Qué nombres aparecerán al ejecutarlo?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run hello.main
blood test hello
```

### Salida del programa

```text
Hello, Barranquilla!
```

### Cómo funciona

`main` llama a `greet` con `"Barranquilla"`. Dentro de `greet`, `${name}` inserta el argumento en una cadena. La última expresión es el valor que devuelve la función.

`main` declara con `needs` el servicio que usa para escribir y con `fails` el error que puede ocurrir. El `?` de `write_out` propaga ese error. Daniel y Ana solo aparecen en la prueba.

### Pruébalo

Cambia únicamente `"Barranquilla"` en `main` por tu ciudad. Repite los dos comandos. El saludo debería cambiar y la prueba debería seguir pasando. ¿Por qué?

[Índice](../../README.es.md) · [Siguiente →](../duration/README.es.md)
