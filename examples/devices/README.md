# Why do 202 alerts mean 200 devices?

**English** · [Español](README.es.md) · [Contents](../../README.md) · 08/20

We record one alert per device from 0 through 199. Devices 7 and 42 send another alert. How many keys should the map hold?

Read [main.blood](main.blood) and predict the output. Run these commands from the repository root.

```sh
blood run devices.main
blood test devices
```

### Program output

```text
202 events, 200 unique devices
```

### How it works

`Vec` keeps every event. The range `0..200u64` excludes 200. `count_devices` inserts each ID as a key in a `Map`. Inserting 7 again replaces its value, so the key count stays the same. The boolean marks an ID as seen.

### Try it

Add `events.push(200)` before the call to `count_devices`. You should get 203 events and 201 devices. Try adding 200 a second time.

[← Previous](../queue/README.md) · [Contents](../../README.md) · [Next →](../tickets/README.md)
