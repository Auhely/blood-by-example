'use strict'
// Blood owns the readings and trace. Keep one worker alive while dragging.
// At most one calculation is in flight and one newer input is pending.
const lighthouse=(()=>{
  let x,y,direct,worker,timer,latest,busy,bytes,drag,lastStep,pending
  const ship=()=>[50+x,81-y]
  const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n))
  function stop(){
    pending?.abort()
    pending=null
    clearTimeout(timer)
    worker?.terminate()
    worker=null
    busy=latest=drag=lastStep=null
  }
  function activate(show){
    stop()
    for(const id of ['backStep','traceName','optics'])$(id).hidden=!show
    document.body.classList.toggle('tower',show)
    $('seek').max=show?6:1000
    canvas.setAttribute('aria-hidden',String(!show))
    if(!show){
      canvas.removeAttribute('tabindex')
      canvas.removeAttribute('aria-label')
      canvas.removeAttribute('role')
      return
    }
    canvas.tabIndex=0
    canvas.setAttribute('role','group')
    canvas.setAttribute('aria-label',t('Barco. Usa las flechas para moverlo.','Ship. Move it with the arrow keys.'))
    $('choices').hidden=true
    $('run').querySelector('kbd').hidden=true
    $('instructions').textContent=t('Mueve el barco con el ratón, el dedo o las flechas. Cada ajuste conserva el paso de Trace.','Move the ship with the mouse, touch or arrow keys. Each change keeps your Trace step.')
    $('next').href='../'+(en?'en':'es')+'/lighthouse/'
    $('next').replaceChildren(t('Lección 53','Lesson 53'),icon('arrow'))
    reset()
  }
  function reset(){
    x=115;y=2;direct=false
    $('angle').value=359
    $('half').value=10
    position=0
    update()
  }
  function failure(){
    stop()
    bytes=null
    model=null
    pause()
    const msg=t('No se pudo calcular la traza. Pulsa Reiniciar para reintentar.','Trace failed. Press Reset to retry.')
    output(msg,true)
    $('message').textContent=msg
    $('state').textContent=''
    $('time').textContent='—'
    $('straight').querySelector('b').textContent=$('circular').querySelector('b').textContent='—'
    focusCode('')
    drawShip(false)
  }
  function send(){
    if(busy||!latest||pending)return
    if(!bytes){
      pending=new AbortController()
      const signal=pending.signal
      timer=setTimeout(failure,5000)
      file('lighthouse.wasm',signal).then(r=>r.arrayBuffer()).then(buffer=>{
        if(signal.aborted)return
        clearTimeout(timer)
        bytes=buffer
        pending=null
        send()
      }).catch(()=>{if(!signal.aborted)failure()})
      return
    }
    if(!worker){
      const w=worker=new Worker('runner.js')
      w.onerror=()=>{if(worker===w)failure()}
      w.onmessage=({data})=>{
        if(worker!==w)return
        clearTimeout(timer)
        busy=false
        if(latest)return send()
        try{
          if(data.err)throw Error(data.err)
          const result=JSON.parse(data.out)
          model={...result,length:result.steps.length-1}
          const code=programs.get(id()).replace(/inspect\([^()]*\)(?=\s*\n    std.sys.Stdio)/,result.call)
          if(source!==code){
            const {scrollTop,scrollLeft}=$('source')
            source=code
            paint()
            $('source').scrollTop=scrollTop
            $('source').scrollLeft=scrollLeft
          }
          output(result.output)
          controls()
          render()
        }catch{failure()}
      }
    }
    const stdin=latest
    latest=null
    busy=true
    timer=setTimeout(failure,5000)
    worker.postMessage({bytes,stdin})
  }
  function update(){
    if(kind!=='lighthouse')return
    pause()
    position=Math.floor(position)
    for(const id of ['angle','half']){
      const input=$(id)
      input.nextElementSibling.textContent=input.value+'°'
      input.setAttribute('aria-valuetext',input.value+'°')
    }
    latest=[en?'en':'es',x,y,$('angle').value,$('half').value].join(' ')
    send()
  }
  function buttons(){
    $('backStep').disabled=!model||position<1
    $('run').querySelector('span').textContent=t('Reiniciar','Reset')
    $('run').querySelector('use').setAttribute('href','#reset')
    $('straight').setAttribute('aria-pressed',direct)
    $('circular').setAttribute('aria-pressed',!direct)
  }
  function drawShip(lit){
    ctx.drawImage(pictures.coast,0,0,240,132)
    ctx.save()
    ctx.translate(50,81)
    // Rotate the display only. Visibility and the selected bearing come from Wasm.
    const rad=Math.PI/180
    const edge=Number($('half').value)*rad
    ctx.rotate(-Number($('angle').value)*rad)
    const light=ctx.createRadialGradient(0,0,0,0,0,220)
    light.addColorStop(0,'#fffedddd')
    light.addColorStop(.55,'#ffcc717a')
    light.addColorStop(1,'#ffba4d0b')
    ctx.fillStyle=light
    ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,260,-edge,edge);ctx.fill()
    ctx.restore()
    const [sx,sy]=ship()
    // Reveal the bearing and the two competing arcs at their trace steps.
    const step=Math.floor(position)
    if(model&&step>0){
      ctx.save()
      ctx.translate(50,81)
      ctx.lineWidth=.7
      ctx.strokeStyle='#ffe3be'
      ctx.setLineDash([2,2])
      ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(x,-y);ctx.stroke()
      if(step>=2){
        ctx.setLineDash([])
        ctx.lineWidth=1.5
        const naive=step===2||step===3
        ctx.strokeStyle=naive?'#ff6b60':'#fffbd6'
        const from=Number($('angle').value),to=model.reading.target
        const reverse=(!naive&&model.reading.gap>180)?from>to:from<to
        ctx.beginPath();ctx.arc(0,0,23,-from*rad,-to*rad,reverse);ctx.stroke()
      }
      ctx.restore()
    }
    const glow=(u,v,r,c)=>{
      const g=ctx.createRadialGradient(u,v,0,u,v,r)
      g.addColorStop(0,c);g.addColorStop(1,'#ffad2800')
      ctx.fillStyle=g;ctx.fillRect(u-r,v-r,2*r,2*r)
    }
    glow(50,81,18,'#fffdb9de')
    if(lit)glow(sx,sy,27,'#ffe387ba')
    ctx.save()
    ctx.translate(sx,sy)
    const rect=(c,u,v,w,h)=>{ctx.fillStyle=c;ctx.fillRect(u,v,w,h)}
    const dark='#170a1e',rim=lit?'#ffac4d':'#b43a4a'
    for(let j=0;j<6;j++)rect(j%2?rim:'#5a1839',-10+j%3*4,13+j*2,19-j*2,1)
    rect(dark,-1,-17,2,26)
    rect('#ff414b',1,-16,8,3);rect('#ff414b',8,-15,4,2)
    for(let j=0;j<17;j++){
      const w=2+Math.floor(j*.56)
      rect(lit?'#fff4c0':'#bf8496',-w-1,j-11,w,1)
      rect(lit?'#ffd078':'#854665',1,j-11,w-1,1)
    }
    rect(dark,-15,7,30,2);rect(dark,-12,9,24,2);rect(dark,-10,11,20,2)
    rect(rim,-12,8,24,1)
    for(let i=-8;i<=8;i+=4)rect(lit?'#ffe998':'#7f2d43',i,10,2,1)
    rect('#ff5352',-13,3,4,4);rect(dark,-12,4,3,2)
    rect('#ff624f',-18,4,5,1)
    if(lit)rect('#ffffde',-1,-1,2,2)
    ctx.restore()
  }
  function renderTrace(){
    if(!model){drawShip(false);return}
    const i=Math.floor(position),cue=model.steps[i],r=model.reading
    const lit=direct?r.direct:r.lit
    drawShip(lit)
    const status=v=>v?t('Luz','Lit'):t('Sombra','Dark')
    $('straight').querySelector('b').textContent=r.gap+'° · '+status(r.direct)
    $('circular').querySelector('b').textContent=model.turn+'° · '+status(r.lit)
    $('time').textContent=(i+1)+' / '+model.steps.length
    $('seek').value=i
    $('seek').setAttribute('aria-valuetext',$('time').textContent)
    $('backStep').disabled=i===0
    if(lastStep!==cue){
      $('state').textContent=cue.label
      $('message').textContent=cue.message
      focusedTerm=cue.term
      focusCode(cue.term)
      lastStep=cue
    }
    mark($('out'),direct?0:1)
  }
  function move(e){
    if(kind!=='lighthouse'||drag!==e.pointerId)return
    const box=canvas.getBoundingClientRect()
    x=clamp(Math.round((e.clientX-box.left)*240/box.width)-50,32,169)
    y=clamp(81-Math.round((e.clientY-box.top)*132/box.height),-32,19)
    update()
  }
  function bind(){
    $('angle').oninput=$('half').oninput=update
    $('backStep').onclick=()=>{pause();position=Math.max(0,Math.floor(position)-1);controls();render()}
    for(const id of ['straight','circular'])$(id).onclick=()=>{
      pause();direct=id==='straight';buttons();render()
    }
    canvas.onpointerdown=e=>{
      if(kind!=='lighthouse'||!e.isPrimary||e.button!==0)return
      canvas.setPointerCapture(e.pointerId);drag=e.pointerId;move(e)
    }
    canvas.onpointermove=move
    canvas.onlostpointercapture=()=>{drag=null}
    canvas.onkeydown=e=>{
      if(kind!=='lighthouse')return
      const offset={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key]
      if(!offset)return
      e.preventDefault()
      x=clamp(x+offset[0],32,169);y=clamp(y+offset[1],-32,19)
      update()
    }
  }
  return {activate,buttons,renderTrace,reset,bind}
})()
