// Browser-only enhancements. Blood generates the documents and search vocabulary.
const root = document.documentElement
const theme = document.querySelector('.theme')
function setTheme(dark) {
  root.classList.toggle('dark', dark)
  theme.setAttribute('aria-pressed', String(dark))
}
theme.hidden = false
try { setTheme(localStorage.getItem('bbe-theme') !== 'light') } catch {}
theme.onclick = () => {
  setTheme(!root.classList.contains('dark'))
  try { localStorage.setItem('bbe-theme', root.classList.contains('dark') ? 'dark' : 'light') } catch {}
}
const field = document.querySelector('.search input')
if (field) {
  field.parentElement.hidden = false
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u0301\u0308]/g,'')
  const items = [...document.querySelectorAll('[data-terms]')].map(li => [li, normalize(li.dataset.terms)])
  const empty = document.querySelector('.empty')
  const count = document.querySelector('.tools small')
  function filter() {
    const terms = normalize(field.value).split(/[^\p{L}\p{N}_+#.]+/u).filter(Boolean)
    const number = /^#?(\d{1,2})$/.exec(field.value.trim())?.[1]
    let shown = 0
    for (const [item, text] of items) {
      item.hidden = number ? Number(text.slice(0, 2)) !== Number(number) :
        !terms.every(word => text.includes(word))
      if (!item.hidden) shown++
    }
    for (const section of document.querySelectorAll('.track')) section.hidden = !section.querySelector('li:not([hidden])')
    empty.hidden = shown > 0
    if (count) count.textContent = shown
  }
  field.addEventListener('input',filter)
  window.addEventListener('pageshow',filter)
  const clear = () => { field.value = ''; filter(); field.focus() }
  empty.querySelector('button').onclick = clear
  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || !field.getClientRects().length) return
    if (e.key === '/' && e.target !== field) { e.preventDefault(); field.focus(); field.select() }
    if (e.target === field && e.key === 'Escape') clear()
    if (e.target === field && e.key === 'Enter') document.querySelector('li:not([hidden]) a')?.click()
  })
  const active = document.querySelector('[aria-current=page]')
  if (active) active.closest('aside').scrollTop = Math.max(0, active.offsetTop - 190)
}
for (const button of document.querySelectorAll('.copy')) {
  if (!navigator.clipboard) continue
  button.hidden = false
  const label = button.querySelector('span')
  const idle = label.textContent
  button.onclick = async () => {
    const code = button.closest('.snippet').querySelector('code')
    try {
      await navigator.clipboard.writeText(code.textContent)
      label.textContent = button.dataset.done
    } catch {
      window.getSelection().selectAllChildren(code)
      label.textContent = root.lang === 'es' ? 'Copia la selección' : 'Copy selection'
    }
    setTimeout(() => label.textContent = idle, 1600)
  }
}
