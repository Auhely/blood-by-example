// The background comes from scenes/world.blood. Sprites, bridges and
// reflections share the same pixel grid, regardless of viewport size.
function makeLandscape(canvas,cancelled='Cancelada') {
  const g=canvas.getContext('2d')
  const W=240,H=132, round=Math.round
  const rect=(x,y,w,h,c)=>{
    g.fillStyle=c
    g.fillRect(round(x),round(y),round(w),round(h))
  }
  const glow=(x,y,r,color)=>{
    const light=g.createRadialGradient(x,y,0,x,y,r)
    light.addColorStop(0,color+'bd')
    light.addColorStop(1,color+'00')
    rect(x-r,y-r,r*2,r*2,light)
  }
  const mix=(a,b,u)=>a+(b-a)*u
  const clamp=x=>Math.max(0,Math.min(1,x))
  const ease=x=>x*x*(3-2*x)
  const gold='#ffcc6e',cream='#fff0bd',mint='#84f8cd',coral='#ff7964',ink='#16142e'
  function tag(x,y,name,color=cream){
    g.font='bold 7px monospace'
    const width=Math.ceil(g.measureText(name).width)+9
    x=Math.max(width/2+2,Math.min(W-width/2-2,x))
    rect(x-width/2,y,width,12,'#15122ddf')
    rect(x-width/2+1,y-1,width-2,14,'#15122dec')
    g.fillStyle=color
    g.textAlign='center'
    g.fillText(name,round(x),round(y)+8)
  }
  const hood=[
    '     111111   ',
    '   115555541  ',
    '  15566555441 ',
    ' 1555555544441',
    ' 1544444333331',
    ' 1443331111111',
    ' 143311111111 ',
    ' 133117111171 ',
    ' 133117111171 ',
    '  13311111111 ',
    '   144555541  ',
    '  181133441   ',
    '  1911222211  ',
    '  1811233221  ',
    '  111122221   ',
    '     11111    '
  ]
  function traveler(x,y,frame,blue,walking,fade,altitude=0){
    const colors=[null,ink,'#514679','#9b3148','#df3842','#fd664d','#ffb678','#ffecac','#bb774c','#ffbe79']
    if(blue)colors.splice(3,4,'#3547a2','#357fd5','#5ad6df','#bffff2')
    const phase=Math.floor(frame/110)%4
    const lift=walking&&phase%2===1?1:0
    const leg=walking?[2,0,-2,0][phase]:1
    g.save()
    g.globalAlpha=fade?.4:1
    if(!altitude)rect(x-8,y-1,16,2,'#0d0d2088')
    y-=altitude
    const top=y-19-lift
    for(let i=0;i<14;i++){
      const dy=Math.sin(frame/270+i*.45)*1.6
      rect(x-3-i,top+10+dy,1,3-i%3*.4,colors[4])
      rect(x-3-i,top+10+dy,1,1,colors[5])
    }
    for(let i=0;i<hood.length;i++)for(let j=0;j<hood[i].length;j++){
      const c=colors[Number(hood[i][j])]
      if(c)rect(x+j-7,top+i,1,1,c)
    }
    for(const sign of [-1,1]){
      const foot=x+sign*2+leg*sign
      rect(x-1+2*sign,top+16,3,2,colors[2])
      rect(foot-1,y-2-lift,3,2,ink)
      rect(foot,y-1-lift,4,1,ink)
    }
    rect(x+4+leg,top+13,2,2,colors[6])
    g.restore()
  }
  function lamp(x,y,on,color,t){
    rect(x-2,y-9,4,9,ink)
    rect(x-1,y-7,1,6,'#885165')
    rect(x-4,y-15,8,8,ink)
    rect(x-5,y-16,10,2,ink)
    rect(x-3,y-18,6,2,ink)
    rect(x-1,y-19,2,2,ink)
    rect(x-3,y-14,6,6,on?color:'#655474')
    if(on){
      glow(x,y-11,14+2*Math.sin(t/200),color)
      rect(x-1,y-13,2,4,cream)
      for(let i=0;i<5;i++)rect(x+Math.sin(i*70+t/500)*6,y-16-((t/120+i*7)%12),1,1,color)
    }
  }
  // A boardwalk with independently positioned ties and support piles.
  function bridge(left,right,level,lit,color,gaps=[]){
    for(let x=left;x<=right;x++){
      if(gaps.some(p=>Math.abs(p-x)<10))continue
      const y=level(x)
      if(x%24===4){
        rect(x-2,y+2,5,H-y,ink)
        rect(x,y+3,1,H-y,'#613956')
        for(let i=0;i<10;i++)rect(x+i,y+13-i,2,2,'#3f2b4a')
      }
      rect(x,y,1,6,ink)
      rect(x,y+1,1,3,x%8===0?'#422b4d':'#845067')
      rect(x,y,1,1,x<=lit?color:'#c27c7f')
      if(x%8===2)rect(x,y+2,1,1,'#d99583')
    }
  }
  function bank(x,y,w){
    rect(x,y,w,H-y,ink)
    for(let i=0;i<w;i++){
      const n=(i*i+17*i)%37
      rect(x+i,y,1,3+n%5,'#4a3055')
      rect(x+i,y,1,1+n%2,'#b8616a')
      if(n%4===1)rect(x+i,y-3,1,3,gold)
      if(n%9===1)rect(x+i,y+9,3,2,'#372344')
    }
  }
  function pennant(x,y,c,t){
    rect(x,y-27,2,27,ink)
    for(let i=0;i<12;i++)rect(x+2+i,y-26+Math.sin(i/3+t/350),1,8-i*.45,c)
    rect(x,y-28,2,2,gold)
  }
  function valley({from,to,u,gem},t,moving){
    const snow=to.weather==='snow', rain=to.weather==='rain'
    const lit=to.light
    const glowColor='#ffbc5b'
    if(rain)rect(0,0,W,H,'#14204855')
    for(let i=0;i<3;i++){
      const x=(58+i*15+t/250)%252-6, y=22+i%2*6
      const wing=round(Math.sin(t/180+i*2))
      rect(x,y,2,1,ink)
      for(const d of [-1,1])rect(x+(d<0?-2:2),y+wing,2,1,ink)
    }
    // Windows, log walls, shingles, chimney and drifting smoke.
    for(let i=0;i<6;i++){
      const v=(t/170+i*4)%24
      rect(215+v*.38+Math.sin(v/3)*1.5,51-v,3+v*.16,3,'#efdae059')
    }
    bank(174,102,66)
    rect(213,49,6,24,ink)
    rect(214,50,3,18,'#975560')
    rect(212,48,8,3,ink)
    rect(186,67,46,35,ink)
    for(let y=70;y<100;y+=4){
      rect(188,y,42,3,'#764052')
      rect(190,y,39,1,'#a25c57')
      rect(218,y,11,3,'#512f4b')
    }
    for(let i=0;i<24;i++){
      const y=49+i
      rect(201-i,y,17+i*2,2,ink)
      rect(202-i,y,14+i*2,1,i%4===0?'#b74449':'#87324b')
      rect(202-i,y,2*i,1,'#64334e')
      rect(201-i,y,3,2,snow?'#d5e7ff':'#ff936d')
      if(i%5===0)rect(207+i,y,7,1,'#e16057')
    }
    rect(178,73,62,3,ink)
    if(snow)rect(179,72,60,2,'#ebefff')
    rect(202,80,11,22,ink)
    rect(204,82,7,19,'#783c4a')
    rect(209,92,1,2,gold)
    for(const x of [191,217]){
      rect(x-1,80,12,12,ink)
      for(let j=0;j<4;j++)rect(x+5*(j%2),81+5*Math.floor(j/2),4,4,lit?(j%2?gold:cream):'#485282')
      if(lit)glow(x+4,86,15,glowColor)
    }
    rect(201,63,5,6,ink)
    rect(202,64,3,4,lit?gold:'#63597a')
    const steps=mix(from.steps,to.steps,u)
    const distance=steps%16
    const x=19+20*(distance<=8?distance:16-distance)
    const path=to.bridge
    const lift=to.lift?.[round(u*(to.lift.length-1))]||0
    bridge(0,181,()=>102,x,lit?gold:mint,path?.gaps)
    bank(0,102,30)
    const poles=path?.active?[30,90,150]:[43,99,154]
    poles.forEach((p,i)=>lamp(p,102,path?.lanterns[i]??lit,glowColor,t))
    if(snow)for(let i=0;i<240;i++)if(!path?.gaps.some(p=>Math.abs(p-i)<10))rect(i,102,1,1,'#cdd8fc')
    if(path?.active){
      for(const p of path.gaps){
        rect(p-11,101,2,6,coral)
        rect(p+9,101,2,6,coral)
        for(let i=0;i<3;i++)rect(p-2+i,109+i,5-2*i,1,cream)
      }
      for(const p of path.jewels){
        const y=round(69+2*Math.sin(t/350+p))
        glow(p,y,14,'#30ddd3')
        if(gem?.width)g.drawImage(gem,p-8,y-8,16,16)
      }
      if(to.action==='gem'&&u<1){
        const y=round(69-u*19)
        glow(x,y,18*(1-u),'#5cffce')
        const size=round(8*(1-u))
        if(size&&gem?.width)g.drawImage(gem,round(x)-size,y-size,2*size,2*size)
        for(let i=0;i<8;i++)rect(x+Math.cos(i*0.785)*14*u,y+Math.sin(i*0.785)*14*u,1,2,mint)
      }
    }
    const right=distance<=8
    g.save()
    if(!right){g.translate(round(x)*2,0);g.scale(-1,1)}
    traveler(x,102,t,false,moving&&u<1&&from.steps!==to.steps&&!lift,false,lift)
    g.restore()
    if(lit)glow(x+6,93-lift,11,glowColor)
    if(snow||rain){
      for(let i=0;i<155;i++){
        const rate=rain?4+i%4:30+i%16
        const py=(i*29+t/rate)%140
        const px=(i*83+(rain?-py*.31:Math.sin(i+t/420)*4)+260)%244
        const c=i%3===0?'#f3f7ffdc':'#c2def79e'
        if(rain){
          for(let j=0;j<3;j++)rect(px-j,py+j*3,1,3,c)
          if(py>100&&py<109)rect(px-3,102,4,1,c)
        }else rect(px,py,i%5?1:2,i%5?1:2,c)
      }
    }
    if(to.action==='step')tag(x,67,Array.from(to.text).slice(0,18).join(''),cream)
  }
  function draw(kind,model,elapsed,t,moving){
    if(kind!=='valley')g.clearRect(0,0,W,H)
    for(let i=0;i<14;i++){
      const x=(i*31+Math.sin(t/1300+i)*3)%230
      rect(x,79+i%4*3,3+i%8,1,'#ffe5c678')
      rect(i*79%230,3+i*97%33,1,1,Math.sin(t/450+i)>.65?cream:'#fff6de64')
    }
    if(kind==='valley')valley(model,t,moving)
    if(kind==='latency'){
      const decided=elapsed>=1,fast=model?.fast
      const path=(x,high)=>94+round((high?-1:1)*19*clamp((x-74)/61))
      const y=x=>path(x,fast)
      const x=24+47*ease(clamp(elapsed)) + (elapsed>1?121*ease(clamp((elapsed-1)/1.85)):0)
      bridge(0,75,()=>94,x,gold)
      for(const high of [true,false]){
        const active=decided&&high===fast, c=high?mint:gold
        bridge(75,239,p=>path(p,high),active?x:0,c)
        bank(193,path(200,high),47)
        lamp(211,path(211,high),active,c,t)
        tag(211,path(211,high)-34,high?'fast':'slow',active?c:'#f6f1ff')
      }
      bank(0,94,47)
      rect(68,69,2,25,ink)
      tag(69,58,'< 100',decided?(fast?mint:gold):cream)
      traveler(x,y(x),t,false,moving,false)
    }
    if(kind==='retries'){
      const count=model?.count||0
      const travel=clamp(elapsed/(count||1))*count
      const x=18+travel*46
      bridge(0,239,()=>103,x,gold)
      bank(0,103,32);bank(216,103,24)
      for(let i=0;i<4;i++){
        const pos=72+i*46,seen=elapsed>=i+1
        const color=model?.bits[i]?mint:gold
        lamp(pos,103,seen,color,t)
        tag(pos,67,seen?(model.bits[i]?'break':String(i+1)):String(i+1),seen?color:'#e1ddfb')
      }
      traveler(x,103,t,false,moving,false)
    }
    if(kind==='replicas'){
      const ms=Math.min(25,elapsed*5)
      const ended=model?.end===5&&ms>=5
      for(const [i,y,limit] of [[0,79,5],[1,117,25]]){
        const blue=!!i, c=blue?'#73e6ff':'#ff917a'
        const time=blue&&ended?5:ms
        const x=26+158*clamp(time/limit)
        const done=time>=limit,success=done&&model.bits[i]
        bridge(0,239,()=>y,x,c)
        bank(0,y,31);bank(198,y,42)
        pennant(207,y,done?(success?mint:coral):c,t)
        tag(44,y-35,blue?'B · 25 ms':'A · 5 ms',c)
        if(done)tag(188,y-35,success?'OK':'Error',success?mint:coral)
        else if(blue&&ended)tag(114,y-23,cancelled,'#dbd0e4')
        traveler(x,y,t,blue,moving&&!done&&!ended,blue&&ended)
        if(success)glow(203,y-19,14,mint)
      }
    }
    for(let i=0;i<21;i++){
      const x=(i*57+Math.cos(t/1500+i)*5)%240
      const y=124-(i*23%47)+Math.sin(i+t/900)*3
      if(Math.sin(i+t/430)>.25)rect(x,y,1,1,gold)
    }
  }
  return draw
}
