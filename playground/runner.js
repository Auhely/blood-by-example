onmessage = async ({data}) => {
  try {
    const wasm = await WebAssembly.compile(data.bytes ?? data)
    const decoder = new TextDecoder()
    const exit = Symbol()
    let size = 0, out = '', err = ''
    const blocked = Object.create(null)
    for (const key of ['freeaddrinfo','getaddrinfo','fcntl','close','open','pread','read','send','shutdown','fstat','getentropy']) {
      blocked[key] = () => { throw Error('Operación bloqueada: ' + key) }
    }
    // Only the bundled scene interpreter gets input. No OS descriptors.
    if (typeof data.stdin === 'string') {
      const input = new TextEncoder().encode(data.stdin)
      let cursor = 0
      blocked.read = (fd,p,n) => {
        if (fd !== 0 || n < 0) throw Error('Entrada inválida')
        const part = input.subarray(cursor, cursor + n)
        new Uint8Array(api.memory.buffer,p,part.length).set(part)
        cursor += part.length
        return part.length
      }
    }
    const api = new WebAssembly.Instance(wasm, {
      env: {...blocked, write(fd, p, n) {
        if ((fd !== 1 && fd !== 2) || n < 0 || (size += n) > 65536) throw Error('Salida fuera de límites')
        const text = decoder.decode(new Uint8Array(api.memory.buffer, p, n),{stream:true})
        if (fd === 1) out += text
        else err += text
        return n
      }},
      wasi_snapshot_preview1: {proc_exit(code) {
        if (code) throw Error('Salida ' + code)
        throw exit
      }}
    }).exports
    try { api._start() } catch (e) { if (e !== exit) throw e }
    postMessage({out:out+decoder.decode(),err})
  } catch (e) { postMessage({err:String(e)}) }
}
