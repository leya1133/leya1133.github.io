module.exports = function qubit(t, nav) {
  const chapters = Object.entries(nav).filter(([key]) => key !== 'iletisim')
  return `<div id="qubit" hidden>
    <div class="dial">
      <svg viewBox="-170 -155 340 310" aria-hidden="true">
        <defs><radialGradient id="orb" cx="32%" cy="22%" r="82%">
          <stop stop-color="var(--paper)"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".17"/>
        </radialGradient></defs>
        <circle r="114" fill="url(#orb)" stroke="currentColor"/>
        <g fill="none" stroke="currentColor" opacity=".34">
          ${[36,69,94].map(r=>`<ellipse rx="${r}" ry="114"/>`).join('')}
          <ellipse rx="114" ry="29"/>
          <path d="M0 -128V128 M-130 0H130 M-82 53L82 -53" stroke-dasharray="4 4"/>
        </g>
        <text y="-135">|0⟩</text><text y="146">|1⟩</text>
        <text x="-94" y="66">y</text><text x="-126" y="-9">−x</text>
        <path d="M0 -114 A114 114 0 0 1 0 114" fill="none" stroke="currentColor" stroke-width="2"/>
        ${chapters.map((_,i)=>{
          const a=(i+.5)*Math.PI/chapters.length
          return `<g class="tick" transform="translate(${141*Math.sin(a)} ${-141*Math.cos(a)})"><circle r="14"/><text y="4">0${i+1}</text></g>`
        }).join('')}
        <path id="arc" fill="none" stroke="currentColor" stroke-width="2"/>
        <circle class="wave" r="114" fill="none" stroke="var(--teal)" stroke-width="3" opacity="0"/><g id="vector"><path d="M0 0V-109" stroke="currentColor" stroke-width="3"/>
          <circle cy="-114" r="13" fill="currentColor" opacity=".2"/><circle cy="-114" r="7" fill="currentColor"/>
        </g><circle r="4" fill="currentColor"/>
      </svg>
    </div>
    <div class="controls">
      <small>${t('Kübitle keşfet','Explore with a qubit')} / Z</small>
      <h2 id="chosen"></h2>
      <p>${t('Küre üzerinde bir açı seç ve ölç. Açı bölümü seçer, ölçüm ise |0⟩ veya |1⟩ sonucunu üretir.','Choose an angle on the sphere and measure. The angle selects a chapter, while measurement returns |0⟩ or |1⟩.')}</p>
      <label for="theta">${t('Kutup açısı','Polar angle')} <output id="degrees"></output></label>
      <input id="theta" type="range" min="0" max="180" value="18">
      <div class="prob"><span id="zero"></span><span id="one"></span></div>
      <div class="distribution" aria-hidden="true"></div>
      <div class="parts">${chapters.map(([key,name],i)=>`<button type="button" data-part="${key}">0${i+1} ${name}</button>`).join('')}</div>
      <button type="button" class="primary" id="measure">${t('Ölç ve bölümü aç','Measure and open')} ↓</button>
      <a class="link" id="all" href="#research">${t('Tümünü göster','Show all')}</a>
    </div>
  </div>
  <div id="reading" hidden><output aria-live="polite"></output><a class="link" href="#qubit">↑ ${t('Yeni açı seç','Choose another angle')}</a></div>`
}
