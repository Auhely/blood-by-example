# ¿Qué prioridad recibe un ticket nuevo?

[English](README.md) · **Español** · [Índice](../../README.es.md) · 09/20

El formulario de soporte solo envía el número del ticket. ¿Podemos clasificar su prioridad sin hacer otra consulta?

Lee [main.blood](main.blood) y predice la salida. Ejecuta estos comandos desde la raíz del repositorio.

```sh
blood run tickets.main
blood test tickets
```

### Salida del programa

```text
Ticket 42 -> normal
```

### Cómo funciona

`Ticket` reúne un identificador y una marca de urgencia. Si quien crea el ticket omite `urgent`, el campo recibe `false`. `priority` lee la marca a través de su parámetro y después `main` todavía puede consultar el identificador.

### Pruébalo

Añade `urgent: true` al ticket 42. El identificador debería mantenerse mientras cambia la prioridad.

[← Anterior](../devices/README.es.md) · [Índice](../../README.es.md) · [Siguiente →](../states/README.es.md)
