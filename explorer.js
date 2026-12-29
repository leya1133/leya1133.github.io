// Angles are chapter bookmarks. No random outcome or physics simulation.
(() => {
  const en = document.documentElement.lang === 'en'
  const t = (tr,eng) => en ? eng : tr
  const chapters = [...document.querySelectorAll('main section,footer')]
  const dialog = document.createElement('dialog')
  dialog.className = 'discovery'
  dialog.innerHTML = `<div class="result-bar"><small></small><button aria-label="${t('Kapat','Close')}">×</button></div>
    <div class="result"></div><button class="again">${t('Başka açı seç','Choose another angle')} ↩</button>`
  document.body.append(dialog)
  dialog.querySelectorAll('button').forEach(button => button.onclick = () => dialog.close())
  const next=document.createElement('button')
  next.className='again'
  dialog.append(next)
  dialog.onclick = event => { if(event.target === dialog) dialog.close() }
  window.addEventListener('hashchange',()=>dialog.close())

  function entries(section) {
    const items = []
    const add = (element,title) => items.push({element,title:title.trim()})
    if (section.id === 'iletisim') {
      section.querySelectorAll(':scope > a').forEach(link => add(link,link.href.startsWith('mailto:') ? t('E-posta','Email') : link.textContent.replace('↗','')))
    } else if (section.id === 'kuayz') {
      add(section.querySelector('.job'),t('İlk kuantum eğitim serisi','First quantum training series'))
      section.querySelectorAll('.kuayz-gallery .print').forEach((photo,i)=>add(photo,i ? t('Millî Teknoloji Atölyesi','National Technology Workshop') : t('Sınıf fotoğrafı','Class photo')))
      add(section.querySelector('.job .link'),t('KUAYZ ekip belgesi','KUAYZ team certificate'))
    } else {
      section.querySelectorAll('.study,.job,.project,.course,.event,:scope > details').forEach(el=>{
        const title = el.querySelector('h3,h4,summary,.course span')
        add(el,title.textContent.replace('↗',''))
      })
    }
    return items
  }

  function instrument(section,index){
    const items = entries(section)
    if(items.length<2)return
    const count=items.length
    const angle=i=>Math.round(180*i/(count-1))
    const panel=document.createElement('div')
    panel.className='angle-panel'
    const name='Qubit '+(index+1)
    const label=t('Açıyı seç','Choose an angle')
    const nodes=items.map((_,i)=>{
      const a=angle(i)*Math.PI/180
      return `<circle cx="${114+85*Math.sin(a)}" cy="${112-85*Math.cos(a)}" r="4.5"/>`
    }).join('')
    panel.innerHTML=`<div class="compass">
      <svg viewBox="0 0 228 224" aria-hidden="true">
        <defs><radialGradient id="globe${index}" cx=".32" cy=".28" r=".76">
          <stop stop-color="#26486a"/><stop offset=".75" stop-color="#0b203b"/><stop offset="1" stop-color="#09162a"/>
        </radialGradient></defs>
        <circle cx="114" cy="112" r="85" fill="url(#globe${index})" stroke="#66819a"/>
        <g fill="none" stroke="#89a2b7" stroke-opacity=".45" stroke-width=".8">
          ${[28,54,73].map(r=>`<ellipse cx="114" cy="112" rx="${r}" ry="85"/>`).join('')}
          ${[-54,-28,0,28,54].map(y=>`<ellipse cx="114" cy="${112+y}" rx="${Math.sqrt(85**2-y**2)*.975}" ry="14"/>`).join('')}
          <path d="M114 21V203M20 112H210" stroke-dasharray="3 4"/>
        </g>
        <path d="M114 27A85 85 0 0 1 114 197" fill="none" stroke="currentColor" stroke-width="2"/>
        <g class="stops">${nodes}</g>
        <g class="needle"><path d="M114 112V27" stroke="currentColor" stroke-width="2"/>
          <circle cx="114" cy="27" r="10" fill="none" stroke="currentColor"/>
          <circle cx="114" cy="27" r="5" fill="currentColor"/></g>
        <circle cx="114" cy="112" r="3" fill="currentColor"/>
        <g fill="currentColor" text-anchor="middle" font-size="11" font-family="monospace"><text x="114" y="14">0°</text><text x="114" y="219">180°</text></g>
      </svg></div>
      <div class="tuner"><label for="angle-${index}">${label} <output></output></label>
        <input id="angle-${index}" type="range" min="0" max="${count-1}" value="0">
        <div class="preview" aria-live="polite"></div>
        <div class="tune-actions"><button class="measure">${t('Ölç ve aç','Measure & open')} ↗</button>
        <button class="advance" aria-label="${t('Sonraki açı','Next angle')}">→</button></div>
      </div>
      <p>${t('Küreyi sürükle veya çubuğu kaydır. Her açı farklı bir içerik açar.','Drag across the sphere or move the slider. Each angle opens a different item.')}</p>`
    const slider=panel.querySelector('input')
    const svg=panel.querySelector('svg')
    function update(){
      const i=Number(slider.value)
      panel.querySelector('.needle').style.transform='rotate('+angle(i)+'deg)'
      panel.querySelector('output').textContent=angle(i)+'°'
      panel.querySelector('.preview').textContent=items[i].title
      slider.setAttribute('aria-valuetext',angle(i)+'° · '+items[i].title)
    }
    function point(e){
      const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
      slider.value=Math.round(Math.atan2(Math.abs(p.x-114),112-p.y)/Math.PI*(count-1))
      update()
    }
    svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);point(e)}
    svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId))point(e)}
    slider.oninput=update
    panel.querySelector('.advance').onclick=()=>{slider.value=(+slider.value+1)%count;update()}
    panel.querySelector('.measure').onclick=()=>{
      const i=+slider.value
      const {element,title}=items[i]
      const clone=element.cloneNode(true)
      clone.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
      if(clone.matches('details'))clone.open=true
      clone.querySelectorAll('details').forEach(d=>d.open=true)
      clone.querySelectorAll('img').forEach(img=>img.loading='eager')
      if(clone.matches('.print') || clone.href?.endsWith('.webp')){
        const img=new Image()
        img.src=clone.href
        img.alt=title
        clone.replaceChildren(img)
      }
      dialog.querySelector('.result').replaceChildren(clone)
      dialog.querySelector('small').textContent=name+' / '+angle(i)+'° · '+title
      dialog.setAttribute('aria-label',title)
      const target=chapters[index+1]
      next.textContent=target ? 'Qubit '+(index+2)+' →' : t('İş yeri eğitimi →','Work placement →')
      next.onclick=()=>{
        dialog.close()
        if(target){
          const toggle=target.querySelector('.try-angle')
          if(toggle?.getAttribute('aria-expanded')==='false')toggle.click()
          location.hash=target.id
          toggle?.focus({preventScroll:true})
          target.scrollIntoView()
        }else{
          const message=document.getElementById('availability')
          message.focus()
          message.scrollIntoView({block:'center'})
        }
      }
      dialog.showModal()
      dialog.scrollTop=0
    }
    update()
    const title=section.querySelector('h2')
    const jump=document.createElement('button')
    jump.className='try-angle'
    jump.type='button'
    panel.id='dial-'+section.id
    jump.setAttribute('aria-controls',panel.id)
    jump.textContent=t('Kübitle keşfet','Explore with a qubit')
    function expand(open){
      panel.hidden=!open
      jump.setAttribute('aria-expanded',String(open))
    }
    expand(false)
    jump.onclick=()=>expand(panel.hidden)
    title.after(jump,panel)
  }
  chapters.forEach(instrument)
})()
