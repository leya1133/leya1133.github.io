// The six cryostat stages double as chapter links.
const repeat = (count, draw) => Array.from({length:count}, (_,i) => draw(i)).join('')
const metal = (id, colors) => `<linearGradient id="${id}">${colors.split(' ').map((color,i,all) =>
  `<stop offset="${i/(all.length-1)}" stop-color="#${color}"/>`).join('')}</linearGradient>`

const wires = repeat(21, i => {
  const x = (i-10)*10
  const offset = i%3 === 0 ? 6 : -5
  return `<path d="M${x} 8 v18 q0 8 ${offset} 14 t0 15 L${x*.92} 92" fill="none" stroke="${i%3?'#d69b40':'#f6d886'}" stroke-width="1.5"/>
  <rect x="${x-2}" y="${20+i%4*6}" width="4" height="15" fill="url(#brass)"/>`
})
const coils = repeat(4, i => `<g transform="translate(${i*48-72} 23)">
  <rect x="-10" width="20" height="46" fill="url(#brass)"/>
  ${repeat(10,j=>`<ellipse cy="${j*4+4}" rx="11" ry="3" fill="none" stroke="url(#rim)" stroke-width="2"/>`)}
</g>`)
const bolts = repeat(23,i => {
  const a = Math.PI * i / 22
  return `<circle cx="${(131*Math.cos(a)).toFixed(1)}" cy="${(13*Math.sin(a)).toFixed(1)}" r="2" fill="#56350e" stroke="#ffe7a3"/>`
})
const defs = `<defs>
  ${metal('brass','73410e df9a35 fff3a0 bd701c 72400f e8b547 f9dc8a b77724 563111')}
  ${metal('rim','bf7924 fff4c0 cf8926 fff5ad f6c247 a4590e')}
  ${metal('steel','425369 f5cf7b 8396ae 384255')}
  <g id="deck">
    <ellipse rx="145" ry="17" fill="#8a571f" stroke="#edbb5c"/>
    <path d="M-145 0a145 17 0 0 0 290 0v10a145 17 0 0 1-290 0Z" fill="url(#brass)" stroke="#ffe5a1"/>
    <ellipse rx="116" ry="10" fill="#422903" stroke="url(#rim)" stroke-width="3"/>
    ${bolts}
  </g>
  <g id="cables">${wires}</g><g id="coils">${coils}</g>
  <g id="posts">${[-123,-91,0,91,123].map(x=>`<g transform="translate(${x} 0)">
    <rect x="-4" width="8" height="96" fill="url(#steel)"/>
    <rect x="-7" y="18" width="14" height="13" fill="url(#brass)"/>
    <rect x="-7" y="67" width="14" height="15" fill="url(#brass)"/></g>`).join('')}</g>
</defs>`
function cryostat(){
  const scales=[1,.92,.84,.77,.73,.67]
  return `<svg viewBox="0 0 360 540" preserveAspectRatio="none" aria-hidden="true">${defs}
  <g transform="translate(180 36)">
    <ellipse cy="-14" rx="164" ry="20" fill="#243c55" stroke="url(#steel)" stroke-width="6"/>
    ${scales.map((scale,i)=>`<g transform="translate(0 ${90*i}) scale(${scale} 1)" class="stage">
      ${i<5?`<use href="#cables"/>${i%2===0?'<use href="#coils"/>':''}<use href="#posts"/>`:
        repeat(23,j=>`<path d="M${(j-11)*10} 9 Q${(j-11)*9} 64 ${(j-11)*2} 39" fill="none" stroke="#ffeab6" stroke-width="1.5"/>`)+
        '<rect x="-29" y="28" width="58" height="23" rx="4" fill="url(#brass)"/><rect x="-13" y="31" width="26" height="16" fill="#142139" stroke="#fff2b5"/>'}
      <use href="#deck"/><ellipse class="signal" rx="144" ry="17" fill="none" stroke="#ffe49a" stroke-width="3" stroke-dasharray="42 560"/>
    </g>`).join('')}
  </g></svg>`
}
module.exports = (t,nav) => `<div id="machine">
  <div class="instrument"><small>${t('Bölüm seç · Açıyla keşfet','Pick a chapter · Explore by angle')}</small>
  <button hidden id="motion" aria-label="${t('Hareketi duraklat','Pause motion')}">Ⅱ</button></div>
  <h2>${t('Bir kübit seç','Choose a qubit')}</h2>
  <div class="assembly">
    ${cryostat()}
    <div class="layers">${Object.entries(nav).map(([id,label],i)=>`
      <a href="#${id}" style="--edge:${[45,43,41,39,38,37][i]}%">
        <span>Qubit 0${i+1}</span><strong>${label}</strong><b aria-hidden="true">↗</b>
      </a>`).join('')}
    </div>
  </div>
</div>
<div id="all"><a class="link" href="#machine">↑ ${t('Katmanlara dön','Back to layers')}</a>
<a class="link" href="#all">${t('Tüm bölümleri göster','Show all chapters')}</a></div>`
