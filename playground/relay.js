'use strict'
// Blood emits each packet's progress, timing, drop and destination.
// The browser interpolates only between adjacent events of the same attempt.
const relay=(()=>{
  let mode,drop,loading,template,art,last,frame,restore
  const ports=['A','B']
  const enabled=id=>$('tower'+id).getAttribute('aria-pressed')==='true'
  const press=(button,on)=>button.setAttribute('aria-pressed',String(on))
  const latency=id=>enabled(id)?Number($('delay'+id).value):0
  const seed=()=>Number($('seed').value)
  function activate(show){
    loading?.abort()
    cancelAnimationFrame(frame)
    document.body.classList.toggle('relaying',show)
    for(const id of ['network','towerA','towerB'])$(id).hidden=!show
    if(!show)return
    $('traceName').hidden=$('backStep').hidden=false
    $('run').querySelector('kbd').hidden=true
    $('choices').hidden=true
    $('instructions').textContent=t('Reloj simulado · Un reintento tras 20 ms de espera. En caso de empate gana A.','Simulated clock · One retry after a 20 ms wait. A wins ties.')
    $('next').href='../'+(en?'en':'es')+'/replicas/'
    $('next').replaceChildren(t('Lección 20 · race_ok','Lesson 20 · race_ok'),icon('arrow'))
    ctx.clearRect(0,0,240,132)
    reset()
  }
  function reset(){
    mode='fixed';drop='A'
    $('delayA').value=30;$('delayB').value=120
    $('rate').value=40;$('seed').value=42
    for(const id of ports)press($('tower'+id),true)
    position=restore=0
    changeInput()
  }
  function buttons(){
    $('run').querySelector('span').textContent=t('Reiniciar','Reset')
    $('run').querySelector('use').setAttribute('href','#reset')
    $('backStep').disabled=!model||position<1
    $('toggle').disabled=$('seek').disabled=!model?.length
    $('copyCode').disabled=!model
  }
  function changeInput(){
    if(kind!=='relay')return
    pause()
    cancelAnimationFrame(frame)
    loading?.abort()
    if(model)restore=Math.floor(position)
    last=model=null
    controls()
    for(const id of ports){
      const slider=$('delay'+id)
      slider.disabled=!enabled(id)
      slider.nextElementSibling.textContent=slider.disabled?t('Apagada','Offline'):slider.value+' ms'
      slider.setAttribute('aria-valuetext',slider.nextElementSibling.textContent)
    }
    press($('fixed'),mode==='fixed')
    press($('seeded'),mode==='seeded')
    $('loss').hidden=mode!=='fixed'
    $('lottery').hidden=mode==='fixed'
    for(const button of $('loss').querySelectorAll('button'))press(button,button.dataset.drop===drop)
    $('rate').nextElementSibling.textContent=$('rate').value+'%'
    if(mode==='seeded'&&(!$('seed').value||!$('seed').validity.valid)){
      clearResult(t('Escribe una semilla entera de 0 a 9999.','Enter a whole seed from 0 to 9999.'))
      return
    }
    frame=requestAnimationFrame(calculate)
  }
  function clearResult(message){
    $('time').textContent='—'
    $('state').textContent=''
    $('message').textContent=message
    output(message,true)
    focusCode('')
    if(art)ctx.drawImage(art,0,0)
  }
  async function calculate(){
    loading=new AbortController()
    const {signal}=loading
    const line=[en?'en':'es',latency('A'),latency('B'),mode==='fixed'?drop:'%',$('rate').value,mode==='fixed'?42:seed()].join(' ')
    try{
      const img=art||new Image()
      if(!art)img.src='scenes/relay.svg'
      const [text,result]=await Promise.all([
        template||file('relay.blood',signal).then(r=>r.text()),
        runModule('relay',signal,line),
        art||img.decode()
      ])
      signal.throwIfAborted()
      const data=JSON.parse(result)
      art=img;template=text
      source=template.replace(/let path = send\(.*\)\?/, 'let path = '+data.call+'?')
      paint()
      output(data.output)
      model={...data,length:data.steps.length-1}
      position=Math.min(restore,model.length)
      $('seek').max=Math.max(1,model.length)
      controls()
      renderTrace()
    }catch{
      if(!signal.aborted){
        model=null
        clearResult(t('Faltan recursos. Pulsa Reiniciar para reintentar.','Resources unavailable. Press Reset to retry.'))
        controls()
      }
    }
  }
  function glow(x,y,r,color){
    const g=ctx.createRadialGradient(x,y,1,x,y,r)
    g.addColorStop(0,color);g.addColorStop(1,color+'00')
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
  }
  function drawLink(id,packet,next,fraction,delivered){
    const side=id==='A'?-1:1
    const x=120+80*side
    const live=enabled(id)
    const tone=live?(side<0?'#ffbe65':'#70f3ff'):'#807088'
    const progress=(packet.progress+(next.progress-packet.progress)*fraction)/1000
    const point=k=>[120+side*80*(1-Math.abs(2*k-1)),k<.5?99-78*k:60-14*(k-.5)]
    ctx.save()
    ctx.lineWidth=1
    ctx.beginPath();ctx.moveTo(120,99);ctx.lineTo(x,60);ctx.lineTo(120,53)
    ctx.setLineDash([2,2]);ctx.strokeStyle=tone;ctx.globalAlpha=live ? .82 : .32;ctx.stroke()
    ctx.setLineDash([])
    ctx.globalAlpha=1
    if(live){
      const [u,v]=point(progress)
      ctx.beginPath();ctx.moveTo(120,99)
      if(progress>=.5)ctx.lineTo(x,60)
      ctx.lineTo(u,v);ctx.strokeStyle=tone;ctx.stroke()
      if(!packet.lost&&!delivered&&progress>0){
        glow(u,v,8,tone)
        ctx.fillStyle='#fffce5';ctx.fillRect(Math.round(u)-2,Math.round(v)-2,5,5)
      }
      glow(x,60,13,tone)
    }
    ctx.translate(x,60)
    if(!live||packet.lost){
      ctx.fillStyle=live?'#ff4d42':'#b6a7c0'
      for(let i=-4;i<=4;i++){
        ctx.fillRect(i,i,2,2);ctx.fillRect(-i,i,2,2)
      }
    }else{
      ctx.rotate(Math.PI/4);ctx.fillStyle=tone;ctx.fillRect(-4,-4,8,8)
      ctx.fillStyle='#fff9d9';ctx.fillRect(-2,-2,4,4)
    }
    ctx.restore()
  }
  function renderTrace(){
    if(!model)return
    const i=Math.floor(position),cue=model.steps[i],next=model.steps[i+1]||cue
    const f=reduced.matches?0:position-i
    ctx.drawImage(art,0,0)
    for(const id of ports){
      const key=id.toLowerCase()
      drawLink(id,cue[key],next.turn===cue.turn?next[key]:cue[key],f,cue.delivered)
    }
    if(cue.delivered){
      glow(120,53,22,'#ffde73')
      ctx.fillStyle='#fff9c4';ctx.fillRect(117,49,7,9)
    }
    $('time').textContent=(i+1)+' / '+model.steps.length
    $('seek').value=i
    $('seek').setAttribute('aria-valuetext',$('time').textContent)
    $('backStep').disabled=i===0
    const ms=Math.round(cue.at+(next.at-cue.at)*f)
    $('state').textContent=t('Intento ','Attempt ')+cue.turn+'   ·   '+ms+' ms'
    if(last!==cue){
      $('message').textContent=cue.message
      focusCode(cue.term)
      last=cue
    }
  }
  function bind(){
    for(const id of ports){
      const button=$('tower'+id)
      button.onclick=()=>{press(button,!enabled(id));changeInput()}
      $('delay'+id).oninput=changeInput
    }
    for(const id of ['fixed','seeded'])$(id).onclick=()=>{mode=id;changeInput()}
    for(const el of $('loss').querySelectorAll('button'))el.onclick=()=>{drop=el.dataset.drop;changeInput()}
    $('rate').oninput=$('seed').oninput=changeInput
    $('reroll').onclick=()=>{$('seed').value=(Math.floor(seed()||0)+1)%10000;changeInput()}
  }
  document.addEventListener('DOMContentLoaded',bind)
  return {activate,buttons,reset,renderTrace}
})()
