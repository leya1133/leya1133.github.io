// Orthographic projection of the six plates and their cable harnesses.
(() => {
  const assembly = document.querySelector('.assembly')
  if (!assembly) return
  const links = [...assembly.querySelectorAll('a')]
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  canvas.setAttribute('aria-hidden','true')
  assembly.prepend(canvas)
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const toggle = document.querySelector('#motion')
  const tau = Math.PI*2
  const radii = [141,123,110,98,88,75]
  const gold = ['#654017','#df9e35','#ffeab1','#b17724','#674015','#efb64f','#fff1b9','#9a6318','#593317']
  let phase=0, aim=0, tilt=0, hover=-1, active=-1, visible=false, frame=0, last=0
  let paused=motion.matches
  function gradient(x,r,palette){
    const g=ctx.createLinearGradient(x-r,0,x+r,0)
    palette.forEach((c,i)=>g.addColorStop(i/(palette.length-1),c))
    return g
  }
  function ring(x,y,r,h,fill,stroke,width=1){
    ctx.beginPath()
    ctx.ellipse(x,y,r,h,0,0,tau)
    if(fill){ctx.fillStyle=fill;ctx.fill()}
    if(stroke){ctx.lineWidth=width;ctx.strokeStyle=stroke;ctx.stroke()}
  }
  function cable(y,r,next,a,rod){
    const depth=Math.sin(a), k=Math.cos(a)
    const x=r*k, end=next*k
    const sy=y+depth*r*.185, ey=y+90+depth*next*.185
    const light=(depth+1)/2
    ctx.strokeStyle=rod?gradient(x,3,gold):'hsl('+ (35+light*8)+' 72% '+ (22+light*49)+'%)'
    ctx.lineWidth=rod?5:1.15
    ctx.beginPath()
    ctx.moveTo(x,sy)
    const bend=rod?0:Math.sin(a*9)*10
    ctx.bezierCurveTo(x+bend,sy+48,end+bend,ey-38,end,ey)
    ctx.stroke()
    const w=rod?5:1.8
    ctx.fillStyle=gradient(x,w,gold)
    ctx.fillRect(x-w,sy+10,2*w,rod?12:7)
    if(rod){
      ctx.fillStyle=gradient(end,5,gold)
      ctx.fillRect(end-5,ey-15,10,12)
    }
  }
  function plate(y,r,selected){
    const h=r*.185
    if(selected){
      ctx.shadowColor='#ffc657'
      ctx.shadowBlur=24
      ring(0,y,r+4,h+3,null,'#fec65d',2)
      ctx.shadowBlur=0
    }
    ring(0,y+7,r,h,'#764611','#f9c874')
    ctx.fillStyle=gradient(0,r,gold)
    ctx.fillRect(-r,y,2*r,7)
    ctx.beginPath()
    ctx.ellipse(0,y+7,r,h,0,0,Math.PI)
    ctx.fill()
    ring(0,y,r,h,gradient(0,r,gold),'#ffe3a1',1.5)
    ring(0,y,r*.89,h*.88,'#58350f','#ffda84')
    ring(0,y,r*.80,h*.77,'#161b26','#af8040')
    for(let j=0;j<40;j++){
      const a=phase+tilt+j*tau/40
      ring(r*.94*Math.cos(a),y+h*.94*Math.sin(a),1.8,1.05,'#382710','#ffdd97',.5)
    }
    if(selected){
      ring(0,y,r+19,h+10,null,'#e8b95188')
      ring((r+19)*Math.cos(phase*5),y+(h+10)*Math.sin(phase*5),3,3,'#ffeda7')
    }
  }
  function draw(){
    const scale=canvas.width/360
    ctx.setTransform(scale,0,0,scale,180*scale,0)
    ctx.clearRect(-180,0,360,540)
    const selected=hover<0?active:hover
    for(let i=0;i<6;i++){
      const y=39+90*i,r=radii[i],next=radii[i+1]||19
      for(const front of [false,true]){
        if(front) plate(y,r,i===selected)
        for(let j=0;j<48;j++){
          const a=j*tau/48+phase+tilt
          if((Math.sin(a)>0)!==front) continue
          const rod=j%8===0
          const fraction=rod?.93:.55+.3*(j%5)/4
          if(i<5)cable(y,r*fraction,next*fraction,a,rod)
          else{
            ctx.beginPath()
            ctx.moveTo(r*.86*Math.cos(a),y+8*Math.sin(a))
            ctx.quadraticCurveTo(48*Math.cos(a),539,18*Math.cos(a),526)
            ctx.strokeStyle=front?'#f8d78c':'#8b6130'
            ctx.lineWidth=1.1
            ctx.stroke()
          }
        }
        if(front && i<5){
          for(let j=0;j<6;j++){
            const a=j*tau/6+phase+tilt+.46
            if(Math.sin(a)<0)continue
            const x=r*.65*Math.cos(a)
            for(let n=0;n<9;n++){
              ring(x,y+32+n*3+Math.sin(a)*6,6,1.9,'#774908',gradient(x,6,gold),1.6)
            }
          }
        }
      }
    }
    ctx.fillStyle=gradient(0,21,gold)
    ctx.fillRect(-21,519,42,15)
    ctx.fillStyle='#0b1b34'
    ctx.fillRect(-11,522,22,9)
  }
  function tick(time){
    frame=0
    if(!visible||document.hidden)return
    if(!paused && time-last<32){refresh();return}
    if(!paused){
      phase+=Math.min(64,time-last)*.000085
      tilt+=(aim-tilt)*.055
    }
    last=time
    draw()
    if(!paused) frame=requestAnimationFrame(tick)
  }
  function refresh(){
    if(!frame) frame=requestAnimationFrame(tick)
  }
  function sync(){
    hover=-1
    active=links.findIndex(a=>a.hash===location.hash)
    links.forEach((a,i)=>a.setAttribute('aria-current',i===active?'location':'false'))
    refresh()
  }
  function setMotion(stop){
    paused=stop
    toggle.setAttribute('aria-pressed',String(stop))
    toggle.textContent=stop?'▶':'Ⅱ'
    refresh()
  }
  toggle.hidden=false
  toggle.onclick=()=>setMotion(!paused)
  motion.onchange=()=>setMotion(motion.matches)
  links.forEach((a,i)=>{
    a.onpointerenter=a.onfocus=()=>{hover=i;refresh()}
    a.onpointerleave=a.onblur=()=>{hover=-1;refresh()}
  })
  assembly.onpointermove=e=>{
    const rect=assembly.getBoundingClientRect()
    aim=((e.clientX-rect.left)/rect.width-.5)*1.5
  }
  assembly.onpointerleave=()=>{aim=0}
  new ResizeObserver(()=>{
    canvas.width=Math.min(900,Math.ceil(canvas.clientWidth*devicePixelRatio))
    canvas.height=canvas.width*1.5
    refresh()
  }).observe(assembly)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()}).observe(assembly)
  addEventListener('hashchange',sync)
  document.addEventListener('visibilitychange',refresh)
  sync()
  setMotion(paused)
})()
