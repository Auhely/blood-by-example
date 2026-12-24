// Blood 0.0.22 uses WASI Preview 1. Keep env.read/write for older lessons.
onmessage = async ({data}) => {
  try {
    const wasm = await WebAssembly.compile(data.bytes ?? data)
    const stdout = new TextDecoder(), stderr = new TextDecoder()
    const exit = Symbol()
    let size = 0, out = '', err = ''
    const env = Object.create(null)
    for (const key of ['freeaddrinfo','getaddrinfo','fcntl','close','open','pread','read','send','shutdown','fstat','getentropy']) {
      env[key] = () => { throw Error('Operación bloqueada: ' + key) }
    }
    env.write = (fd, p, n) => {
      if ((fd !== 1 && fd !== 2) || n < 0 || n > 65536 - size) throw Error('Salida fuera de límites')
      const bytes = new Uint8Array(api.memory.buffer, p, n)
      size += n
      if (fd === 1) out += stdout.decode(bytes, {stream:true})
      else err += stderr.decode(bytes, {stream:true})
      return n
    }

    // Each wasm32 iovec is two little-endian u32 values, pointer then length.
    function vectored(io, reading) {
      return (fd, vectors, count, result) => {
        if (reading ? fd !== 0 : fd !== 1 && fd !== 2) throw Error('Descriptor inválido')
        const mem = new DataView(api.memory.buffer)
        const start = vectors >>> 0
        if (count < 0 || count > 1024 || start + count * 8 > mem.byteLength ||
            (result >>> 0) + 4 > mem.byteLength) throw Error('Vector inválido')
        let total = 0
        for (let i = 0; i < count; i++) {
          const pos = start + 8 * i
          const ptr = mem.getUint32(pos, true)
          const len = mem.getUint32(pos + 4, true)
          if (ptr + len > mem.byteLength) throw Error('Memoria fuera de límites')
          const n = io(fd, ptr, len)
          total += n
          if (n < len) break
        }
        mem.setUint32(result >>> 0, total, true)
        return 0
      }
    }
    const wasi = {
      fd_write: vectored(env.write, false),
      proc_exit(code) {
        if (code) throw Error('Salida ' + code)
        throw exit
      }
    }
    // Only the bundled interpreters receive a copy of the program's output.
    if (typeof data.stdin === 'string') {
      const input = new TextEncoder().encode(data.stdin)
      let cursor = 0
      env.read = (fd, p, n) => {
        if (fd !== 0 || n < 0) throw Error('Entrada inválida')
        const part = input.subarray(cursor, cursor + n)
        new Uint8Array(api.memory.buffer, p, part.length).set(part)
        cursor += part.length
        return part.length
      }
      wasi.fd_read = vectored(env.read, true)
    }
    const api = new WebAssembly.Instance(wasm, {env, wasi_snapshot_preview1:wasi}).exports
    try { api._start() } catch (e) { if (e !== exit) throw e }
    postMessage({out:out + stdout.decode(), err:err + stderr.decode()})
  } catch (e) { postMessage({err:String(e)}) }
}
