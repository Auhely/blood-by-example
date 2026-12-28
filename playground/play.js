'use strict'
// The browser owns controls, the animation clock and canvas. The bundled
// Blood modules run the selected source and interpret its actual stdout.
const $=id=>document.getElementById(id)
const en=document.documentElement.lang==='en'
const t=(es,eng)=>en?eng:es
const scenes={
  latency:[99,'El camino del viajero','The traveler’s path','¿Qué camino elige el viajero si la respuesta tarda exactamente 100 ms?','Which path does the traveler take if the response takes exactly 100 ms?'],
  retries:[3,'El valle de los faroles','The lantern valley','Cambia el resultado de cada intento. ¿Cuántos faroles se encienden antes de salir del ciclo?','Change each attempt’s outcome. How many lanterns light up before the loop ends?'],
  replicas:[1,'La carrera de mensajeros','The messenger race','Compara el primer resultado con el primer éxito. ¿Qué ocurre si A falla?','Compare the first result with the first success. What happens if A fails?'],
  api:[1,'Un paseo bajo la lluvia','A walk in the rain','Elige el clima y los pasos. ¿Por qué el viajero avanza una casilla más?','Choose the weather and steps. Why does the traveler move one extra space?'],
  valley:[4,'Una noche en el valle','A night in the valley','Cambia el ciclo y observa cómo cada mensaje de la consola mueve al viajero.','Change the loop and see how each console message moves the traveler.'],
  bridge:[0,'El puente de las gemas','The gem bridge','Cruza dos huecos y recoge tres gemas. ¿Qué pasa si dejas una atrás?','Cross two gaps and collect three gems. What if you leave one behind?'],
  messenger:[0,'El mensajero','The Messenger','Envía una orden a Blood. Recoge las gemas en las casillas 1, 4 y 7 para iluminar la casa.','Send Blood a command. Collect the gems on spaces 1, 4 and 7 to light the house.'],
  lighthouse:[0,'El faro','The Lighthouse','¿358° o 2°? Arrastra el barco y compara dos formas de medir el giro.','358° or 2°? Drag the ship and compare two ways to measure the turn.'],
  relay:[0,'El relevo','The Relay','Cada intento tiene 100 ms para llegar al castillo. Toca una torre para desconectarla.','Each attempt has 100 ms to reach the castle. Tap a tower to disconnect it.']
}
const names=Object.keys(scenes), sky={sunset:'latency',day:'day',night:'retries'}
const language=document.querySelector('.lang'),langUrl=language.getAttribute('href')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const canvas=$('screen'),ctx=canvas.getContext('2d'),draw=makeLandscape(canvas,t('Cancelada','Cancelled'))
const empty={sky:'sunset',weather:'clear',steps:0,light:false}
const pictures={}, programs=new Map()
let focusedTerm,initialBridge,kind,n,op,source,model,position=0,playing=false,speed=1,raf,last,active,ready=false
const id=()=>kind+'-'+n
const guided=()=>['latency','retries','replicas'].includes(kind)
function icon(name){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  const use=document.createElementNS(svg.namespaceURI,'use')
  use.setAttribute('href','#'+name)
  svg.append(use)
  return svg
}
function setButton(el,label,name){
  el.title=label
  el.setAttribute('aria-label',label)
  el.replaceChildren(icon(name))
}
function group(label,buttons){
  const row=document.createElement('div'),title=document.createElement('b')
  row.className='group'
  row.setAttribute('role','group')
  row.setAttribute('aria-label',label)
  title.textContent=label
  row.append(title)
  for(const [text,selected,v,mode=op] of buttons){
    const b=document.createElement('button')
    b.textContent=text
    b.setAttribute('aria-pressed',selected)
    b.onclick=()=>{
      const i=[...$('choices').querySelectorAll('button')].indexOf(b)
      change(kind,v,mode)
      $('choices').querySelectorAll('button')[i].focus({preventScroll:true})
    }
    row.append(b)
  }
  $('choices').append(row)
}
const originalInstructions=$('instructions').textContent
function inputs(){
  const messaging=kind==='messenger'
  $('terminalPanel').hidden=!messaging
  $('choices').hidden=messaging
  $('instructions').textContent=messaging?t('Usa ↑ y ↓ para recuperar órdenes. La consola acepta español e inglés.','Use ↑ and ↓ to recall commands. The console accepts English and Spanish.'):originalInstructions
  $('run').querySelector('kbd').hidden=messaging
  if(messaging){
    entries=[]
    historyIndex=0
    command.value=''
    warning()
    return
  }
  $('choices').replaceChildren()
  if(kind==='latency')return group(t('Latencia','Latency'),[99,100,101].map(v=>[v+' ms',n===v,v]))
  if(kind==='replicas')group(t('Operador','Operator'),['race','race_ok'].map(m=>[m,op===m,n,m]))
  if(kind==='retries'||kind==='replicas'){
    const race=kind==='replicas'
    return group(race?t('Respuestas','Responses'):t('Intentos','Attempts'),(race?[2,1]:[8,4,2,1]).map((flag,i)=>{
      const on=!!(n&flag)
      return [(race?'AB'[i]:i+1)+' '+(on?t('Éxito','OK'):t('Fallo','Fail')),on,n^flag]
    }))
  }
  if(kind==='bridge')return group(t('Estrategia','Strategy'),[t('Todas','All gems'),t('Solo dos','Only two'),t('Sin saltar','No jumps')].map((s,i)=>[s,n===i,i]))
  group(t('Clima','Weather'),[[t('Lluvia','Rain'),n<3,n%3],[t('Nieve','Snow'),n>=3,n%3+3]])
  group(kind==='api'?t('Pasos','Steps'):t('Ciclo','Loop'),(kind==='api'?[2,5,8]:['1..2','1..4','1..6']).map((v,i)=>[v,n%3===i,n-n%3+i]))
}
function paint(){
  focusedTerm=null
  const pane=$('source')
  pane.replaceChildren()
  for(const line of source.trimEnd().split('\n')){
    const row=document.createElement('span')
    let last=0
    for(const m of line.matchAll(/\/\/.*|"(?:\\.|[^"\\])*"|[a-zA-Z_]\w*|\d+\w*/g)){
      const s=m[0],token=document.createElement('span')
      row.append(line.slice(last,m.index))
      last=m.index+s.length
      token.className=s.startsWith('//')?'comment':s[0]==='"'?'str':/^\d/.test(s)?'number':
        /^(namespace|fn|let|pub|if|else|fails|needs|break|for|in|provide|catch|enum|true|false|fail|race|race_ok)$/.test(s)?'kw':
        /^(u\d+|i\d+|bool|str|std|[A-Z]\w*)$/.test(s)?'type':line[last]==='('?'call':''
      token.textContent=s
      row.append(token)
    }
    row.append(line.slice(last)||' ')
    pane.append(row)
  }
  pane.scrollTop=pane.scrollLeft=0
}
function mark(pane,index){
  const target=pane.children[index],prev=pane.querySelector('.active')
  if(target===prev)return
  prev?.classList.remove('active')
  if(!target)return
  target.classList.add('active')
  const box=pane.getBoundingClientRect(),line=target.getBoundingClientRect()
  if(line.top<box.top||line.bottom>box.bottom)pane.scrollTop+=line.top-box.top-box.height*.36
}
function focusCode(term){
  const lines=source.split('\n')
  const start=kind==='replicas'?lines.findIndex(s=>s.trim()===op+' {'):0
  mark($('source'),term?lines.findIndex((s,i)=>i>=start&&s.includes(term)):-1)
}
function output(text,placeholder=false){
  $('out').dataset.empty=placeholder
  $('out').replaceChildren(...text.trimEnd().split('\n').map(line=>{
    const span=document.createElement('span')
    span.textContent=line+'\n'
    return span
  }))
  $('out').scrollTop=0
}
function controls(){
  const end=model&&position>=model.length
  $('toggle').disabled=!model
  $('step').disabled=!model||!!end
  $('seek').disabled=!model
  setButton($('toggle'),playing?t('Pausar','Pause'):end?t('Repetir','Replay'):t('Reproducir','Play'),playing?'pause':end?'reset':'play')
  $('run').disabled=!ready
  if(kind==='relay')return relay.buttons()
  if(kind==='lighthouse')return lighthouse.buttons()
  if(kind==='messenger'){
    $('run').querySelector('span').textContent=t('Reiniciar','Reset')
    $('run').querySelector('use').setAttribute('href','#reset')
    $('example').hidden=!!entries.length
    for(const b of [$('send'),$('example'),...verbs])b.disabled=!!active
    command.readOnly=!!active
    return
  }
  $('run').querySelector('span').textContent=active?t('Detener','Stop'):t('Ejecutar','Run')
  $('run').querySelector('use').setAttribute('href',active?'#pause':'#play')
}
function change(name,value,method='race_ok'){
  cancel()
  kind=name;n=value;op=method
  const row=scenes[kind],next=names[(names.indexOf(kind)+1)%names.length]
  const hash='#'+kind+'/'+n+(kind==='replicas'?'/'+op:'')
  history.replaceState(null,'',hash)
  language.href=langUrl+hash
  for(const link of document.querySelectorAll('nav a')){
    if(link.hash==='#'+kind)link.setAttribute('aria-current','page')
    else link.removeAttribute('aria-current')
  }
  $('next').href='#'+next
  $('next').replaceChildren(scenes[next][en?2:1],icon('arrow'))
  $('title').textContent=row[en?2:1]
  document.title=$('title').textContent+' · Blood Playground'
  $('prompt').textContent=row[en?4:3]
  source=programs.get(id())
  paint()
  inputs()
  lighthouse.activate(kind==='lighthouse')
  relay.activate(kind==='relay')
  $('copyCode').disabled=kind==='relay'
  if(kind==='lighthouse'||kind==='relay')output(t('Calculando…','Calculating…'),true)
  else if(kind==='messenger')output(t('Aquí verás tus órdenes y la salida de Blood.','Your commands and Blood output will appear here.'),true)
  else output(t('Pulsa Ejecutar para ver la salida.','Select Run to see the output.'),true)
  controls()
  render()
}
function openScene(){
  if(!ready)return
  const [key,num,method]=location.hash.slice(1).split('/')
  const name=names.includes(key)?key:names[0]
  const value=programs.has(name+'-'+num)?Number(num):scenes[name][0]
  change(name,value,method==='race'?'race':'race_ok')
}
async function file(path,signal){
  const res=await fetch('scenes/'+path,{signal})
  if(!res.ok)throw Error(path)
  return res
}
async function runModule(name,signal,stdin){
  const bytes=await (await file(name+'.wasm',signal)).arrayBuffer()
  signal.throwIfAborted()
  return new Promise((resolve,reject)=>{
    const worker=new Worker('runner.js')
    const stop=()=>done(Error('stopped'))
    const timer=setTimeout(()=>done(Error('timeout')),5000)
    function done(err,result){
      clearTimeout(timer)
      signal.removeEventListener('abort',stop)
      worker.terminate()
      if(err)reject(err)
      else resolve(result)
    }
    signal.addEventListener('abort',stop,{once:true})
    worker.onmessage=({data})=>done(data.err,data.out)
    worker.onerror=()=>done(Error('worker'))
    worker.postMessage({bytes,stdin},[bytes])
  })
}
function cancel(){
  active?.abort()
  active=null
  model=null
  position=0
  pause()
}
async function run(){
  if(kind==='relay')return relay.reset()
  if(kind==='lighthouse')return lighthouse.reset()
  if(kind==='messenger'){change('messenger',0);return}
  const stopping=!!active
  cancel()
  render()
  output(stopping?t('Ejecución detenida.','Execution stopped.'):t('Ejecutando…','Running…'),true)
  if(stopping){controls();return}
  active=new AbortController()
  const signal=active.signal
  controls()
  try{
    const out=await runModule(id(),signal)
    const data=guided()?await runModule('playback',signal,[en?'en':'es',kind,n,op].join(' ')+'\n'+out):await runModule('trail',signal,out)
    signal.throwIfAborted()
    const result=JSON.parse(data)
    if(result.frames){
      result.length=result.frames.length
      const lines=out.split('\n')
      for(const frame of result.frames)frame.text=lines[frame.line-1]
    }
    if(!result.length||result.truncated)throw Error('timeline')
    output(out)
    model=result
    if(reduced.matches){position=model.length;render()}
    else play()
  }catch(error){
    if(!signal.aborted){
      model=null
      output(t('No se pudo ejecutar el módulo. Vuelve a intentarlo.','The module could not run. Please try again.'),true)
      $('message').textContent=$('out').textContent
    }
  }finally{
    if(!signal.aborted){active=null;controls()}
  }
}
// The console only keeps accepted inputs. Blood parses every message and
// replays the bounded event stream, including collisions and pickups.
let historyIndex=0,entries=[],initialRoute
const command=$('command')
function describeCommand(frame){
  const event=frame.text.split(' ')[0]
  const term=event==='@pasos'?'return "@pasos':('"'+event+'"')
  const state=t('Casilla ','Space ')+frame.steps+'/8  ·  '+t('Gemas ','Gems ')+frame.bridge.gems+'/3'
  const info={
    weather:t('El clima cambia y el viajero sigue en su casilla.','The weather changes without moving the traveler.'),
    sky:t('Cambia la hora del día.','The time of day changes.'),
    jump:t('El salto avanza dos casillas.','A jump moves two spaces.'),
    walk:t('El viajero sigue tu orden.','The traveler follows your command.'),
    gem:frame.light?t('¡Tres gemas! La casa está iluminada.','Three gems! The house is lit.'):t('Una gema más, un farol encendido.','One more gem, one more lantern.'),
    empty:t('Aquí no hay gema. Busca en las casillas 1, 4 y 7.','No gem here. Look on spaces 1, 4 and 7.'),
    edge:t('El camino termina en 8. Prueba menos pasos o reinicia.','The path ends at 8. Try fewer steps or reset.')
  }
  if(frame.hint==='collect'){
    info[frame.action]=t('¡Hay una gema aquí! Escribe «recoger».','There’s a gem here! Type “collect”.')
  }
  return [term,state,info[frame.action]]
}
function warning(text=''){
  $('error').hidden=!text
  $('error').textContent=text
  command.setAttribute('aria-invalid',String(!!text))
}
async function send(lines){
  if(active||kind!=='messenger')return
  warning()
  if(entries.length+lines.length>31)return warning(t('Historial lleno. Reinicia el recorrido.','History full. Reset the journey.'))
  pause()
  const signal=(active=new AbortController()).signal
  controls()
  try{
    const next=entries.slice()
    for(const line of lines){
      const event=(await runModule('messenger',signal,line)).trim()
      if(event.startsWith('!')){
        warning(event==='!distance'?t('Usa de 1 a 8 pasos. Prueba «caminar 5».','Use 1 to 8 steps. Try “walk 5”.'):
          t('Orden desconocida. Prueba lluvia, nieve, despejar, noche, día, caminar, saltar o recoger.','Unknown command. Try rain, snow, clear, night, day, walk, jump or collect.'))
        command.select()
        return
      }
      next.push({line,event})
    }
    const result=JSON.parse(await runModule('trail',signal,'@mensaje\n'+next.map(v=>v.event).join('\n')))
    signal.throwIfAborted()
    result.frames.shift()
    if(result.truncated||result.frames.length!==next.length)throw Error('timeline')
    result.frames.forEach((frame,i)=>frame.text=next[i].event)
    position=entries.length
    entries=next
    historyIndex=entries.length
    model={frames:result.frames,length:entries.length}
    output(entries.map(({line,event})=>'> '+line+'   →   '+event).join('\n'))
    command.value=''
    if(reduced.matches){position=model.length;render()}
    else play()
  }catch{
    if(!signal.aborted)warning(t('No se pudo leer la orden. Vuelve a intentarlo.','Could not read the command. Try again.'))
  }finally{
    if(!signal.aborted){active=null;controls()}
  }
}
$('terminal').onsubmit=e=>{
  e.preventDefault()
  if(!command.value.trim()){warning(t('Escribe una orden.','Enter a command.'));command.focus();return}
  send([command.value.trim()])
}
command.oninput=()=>{warning();historyIndex=entries.length}
command.onkeydown=e=>{
  if(!['ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault()
  historyIndex=Math.max(0,Math.min(entries.length,historyIndex+(e.key==='ArrowUp'?-1:1)))
  command.value=entries[historyIndex]?.line||''
  warning()
}
const verbs=[...document.querySelectorAll('.verbs button:not(#example)')]
for(const button of verbs)button.onclick=()=>send([button.textContent])
$('example').onclick=()=>send(verbs.map(b=>b.textContent))

function describe(frame){
  if(kind==='messenger')return describeCommand(frame)
  const a=frame.action
  if(kind==='bridge'){
    const label=t('Gemas ','Gems ')+frame.bridge.gems+'/3  ·  '+t('Faroles ','Lanterns ')+frame.bridge.lamps+'/3'
    const terms={start:'world.play',sky:'world.night',walk:'player.walk',gem:'player.collect',jump:'player.jump',lanterns:'world.lanterns',light:'world.lights',blocked:'player.walk'}
    const explain={
      start:'Collect three gems and light the lanterns.',sky:'Night falls on the bridge.',
      gem:'The gem goes into your bag.',lanterns:'Each gem powers one lantern.',
      jump:'The traveler jumps two spaces.',blocked:'A gap blocks the path. Try a jump.',
      walk:'There is a gem here.',light:'All three lanterns and the cabin are lit!'
    }
    if(frame.steps===8&&frame.bridge.gems<3)explain.walk='You crossed the bridge but left a gem behind.'
    if(frame.steps===8&&frame.bridge.gems===3)explain.walk='The whole bridge is lit!'
    return [terms[a],label,t(frame.hint||'Cae la noche en el puente.',explain[a])]
  }
  const term=kind==='api'?({'@día':'world.day','@luz':'world.lights','@lluvia':'world.rain','@nieve':'world.snow','@despejar':'world.clear','@ocaso':'world.sunset','@noche':'world.night',Hola:'write_out'}[frame.text]||'player.walk'):
    ({weather:'let weather',walk:'@pasos',step:'Paso',light:'@luz',sky:'@noche'})[a]
  const label=t('Pasos','Steps')+' = '+frame.steps+'  ·  '+frame.text
  const info={
    sky:t('La orden cambia el cielo sin mover al viajero.','Changing the sky leaves the traveler in place.'),
    weather:t('winter decide entre nieve y lluvia.','winter selects snow or rain.'),
    walk:t('La orden suma los pasos indicados.','The command adds the requested steps.'),
    step:t('Cada línea de texto añade un paso.','Each line of text adds one step.'),
    light:t('La luz enciende la cabaña y los faroles.','The lights turn on in the cabin and along the path.')
  }
  if(frame.text==='@despejar')info.weather=t('El cielo se despeja.','The sky clears.')
  if(kind==='api'&&a==='light')info.light=t('«Hola» añadió un paso a los de player.walk().','“Hola” added one step to player.walk().')
  return [term,label,info[a]]
}
function render(){
  if(kind==='relay')return relay.renderTrace()
  if(kind==='lighthouse')return lighthouse.renderTrace()
  const time=position*1000
  const moving=playing&&!reduced.matches
  const clock=$('time')
  let term='',state='',message=''
  const background=(name,alpha=1)=>{
    ctx.globalAlpha=alpha
    ctx.drawImage(pictures[name],0,0,240,132)
    ctx.globalAlpha=1
  }
  if(guided()){
    draw(kind,model,position,time,moving)
    backgroundBehind(kind)
    clock.textContent=kind==='replicas'?Math.floor(position*5)+' ms':Math.floor(position)+' / '+(model?.length||0)
    const cue=model?.cues.findLast(c=>c.at<=time)
    if(cue)({term,label:state,message}=cue)
    else if(kind==='latency'){
      term='classify(ms)';state='ms = '+n
      message=t('La condición ms < 100 decide si el viajero sube o baja.','The condition ms < 100 determines whether the traveler goes up or down.')
    }else if(kind==='retries'){
      term='let used';state='count = 0'
      message=t('Pulsa cada intento para alternar entre éxito y fallo. El primer éxito ejecuta break.','Toggle an attempt to change its outcome. The first success triggers break.')
    }else{
      term=op+' {';state=op+'  ·  A 5 ms  ·  B 25 ms'
      message=t('El programa ejecuta ambos operadores. Elige cuál seguir en la escena.','The program runs both operators. Choose which one to follow in the scene.')
    }
  }else{
    const start=kind==='messenger'?initialRoute:kind==='bridge'?initialBridge:empty
    const i=Math.ceil(position),to=model?.frames[i-1]||start,from=model?.frames[i-2]||start
    const v=Math.min(1,(position-i+1)*1.18),u=v*v*(3-2*v)
    background(sky[from.sky])
    if(to.sky!==from.sky)background(sky[to.sky],u)
    draw('valley',{from,to,u,gem:pictures.gem},position,time,moving)
    clock.textContent=i+' / '+(model?.length||0)
    mark($('out'),i-1)
    if(i)[term,state,message]=describe(to)
    else if(kind==='messenger'){
      term='read_all_bytes'
      state=t('Casilla 0/8  ·  Gemas 0/3','Space 0/8  ·  Gems 0/3')
      message=t('Escribe «caminar 1» para llegar a la primera gema o pulsa una orden para enviarla.','Type “walk 1” to reach the first gem or click a command to send it.')
    }else if(kind==='bridge'){
      term='player.ahead';state=t('Gemas 0/3  ·  Faroles 0/3','Gems 0/3  ·  Lanterns 0/3')
      message=t('ahead() mira la siguiente casilla. here() comprueba si hay una gema bajo tus pies.','ahead() checks the next space. here() looks for a gem under your feet.')
    }else{
      term=kind==='api'?'player.walk':'for i';state=source.split('\n').find(s=>s.includes(term)).trim()
      message=t('Cada línea de texto suma un paso. Las órdenes que empiezan con @ controlan el paisaje.','Each line of text adds a step. Commands starting with @ control the landscape.')
    }
  }
  $('seek').value=model?Math.round(1000*position/model.length):0
  $('seek').setAttribute('aria-valuetext',clock.textContent)
  if($('message').textContent!==message||$('state').textContent!==state){
    $('state').textContent=state
    $('message').textContent=message
  }
  if(focusedTerm!==term){
    focusedTerm=term
    focusCode(term)
  }
}
function backgroundBehind(name){
  ctx.globalCompositeOperation='destination-over'
  ctx.drawImage(pictures[name],0,0,240,132)
  ctx.globalCompositeOperation='source-over'
}
function pause(){
  cancelAnimationFrame(raf)
  playing=false
  controls()
}
function tick(now){
  if(!playing)return
  const delta=now-last
  if(delta>=30){
    position=Math.min(model.length,position+Math.min(100,delta)*speed/1000)
    last=now
    if(position>=model.length)pause()
    render()
  }
  if(playing)raf=requestAnimationFrame(tick)
}
function play(){
  if(position>=model.length)position=0
  playing=true
  last=performance.now()
  controls()
  render()
  raf=requestAnimationFrame(tick)
}
$('toggle').onclick=()=>playing?pause():play()
$('step').onclick=()=>{
  position=Math.min(model.length,Math.floor(position)+1)
  pause()
  render()
}
$('seek').oninput=()=>{
  position=model.length*Number($('seek').value)/Number($('seek').max)
  pause()
  render()
}
$('speed').onclick=()=>{
  speed=speed===1?2:speed===2 ? 0.5 : 1
  $('speed').textContent=speed+'×'
}
$('run').onclick=run
document.addEventListener('keydown',event=>{
  if((kind==='lighthouse'||kind==='relay')&&event.key==='Enter'&&event.target===document.body){if(!event.repeat&&model)$('toggle').click();return}
  if(event.key==='Enter'&&!event.repeat&&event.target===document.body&&ready&&kind!=='messenger')run()
})
let copied
$('copyCode').onclick=async()=>{
  const text=$('copyCode').querySelector('span')
  try{
    await navigator.clipboard.writeText(source)
    text.textContent=t('Copiado','Copied')
  }catch{
    const range=document.createRange()
    range.selectNodeContents($('source'))
    const selection=getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    text.textContent=t('Seleccionado','Selected')
  }
  clearTimeout(copied)
  copied=setTimeout(()=>text.textContent=t('Copiar','Copy'),1500)
}
window.addEventListener('hashchange',openScene)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()})
reduced.addEventListener('change',()=>{if(reduced.matches&&playing){position=model.length;pause();render()}})
async function init(){
  const signal=new AbortController().signal
  const [catalog,preview]=await Promise.all([
    file('cases.json',signal).then(r=>r.json()),
    runModule('trail',signal,'@puente'),
    ...['latency','retries','replicas','day','gem'].map(async key=>{
      const img=new Image()
      img.src='scenes/'+key+'.svg'
      await img.decode()
      pictures[key]=img
    })
  ])
  initialBridge=JSON.parse(preview).frames[0]
  for(const entry of catalog)programs.set(entry.id,entry.source)
  if(programs.size!==38||!initialBridge.bridge.active)throw Error('catalog')
  const [code,route,lesson]=await Promise.all([
    file('messenger.blood',signal).then(r=>r.text()),
    runModule('trail',signal,'@mensaje'),
    file('lighthouse.blood',signal).then(r=>r.text()),
    (async()=>{
      const img=new Image()
      img.src='scenes/coast.svg'
      await img.decode()
      pictures.coast=img
    })()
  ])
  programs.set('relay-0','')
  programs.set('lighthouse-0',lesson)
  lighthouse.bind()
  programs.set('messenger-0',code)
  initialRoute=JSON.parse(route).frames[0]
  ready=true
  openScene()
}
init().catch(()=>{
  ready=false
  $('run').disabled=false
  $('run').querySelector('span').textContent=t('Recargar','Reload')
  $('run').onclick=()=>location.reload()
  output(t('Faltan recursos. Recarga la página.','Some resources are missing. Reload the page.'),true)
})
