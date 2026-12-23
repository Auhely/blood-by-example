import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const bytes = await readFile(process.argv[2] ?? 'minutes.wasm')
const { instance } = await WebAssembly.instantiate(bytes)
const api = instance.exports
api.__wasm_call_ctors?.()
assert.equal(api.minutes(59), 0)
assert.equal(api.minutes(60), 1)
assert.equal(api.minutes(125), 2)
console.log('125 seconds ->', api.minutes(125), 'whole minutes')
