# What priority does a new ticket get?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 09/20

The support form sends only a ticket ID. Can we classify its priority without a separate lookup?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run tickets.main
blood test tickets
```

### Program output

```text
Ticket 42 -> normal
```

### How it works

`Ticket` groups an ID and an urgency flag. The field declaration supplies `false` when the caller leaves `urgent` out. `priority` reads the flag through its parameter, and `main` can still read the ID afterwards.

### Try it

Set `urgent: true` on ticket 42. The ID should stay the same while the priority changes.

[← Previous](../devices/README.md) · [Contents](../../README.md) · [Next →](../states/README.md)
