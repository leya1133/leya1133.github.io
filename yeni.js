const root = document.documentElement
try {
  root.dataset.theme = localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
} catch {}
addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('#theme')
  const update = () => toggle.setAttribute('aria-pressed', root.dataset.theme === 'dark')
  update()
  toggle.onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
    update()
    try { localStorage.setItem('theme', root.dataset.theme) } catch {}
  }
  const language = document.querySelector('#language')
  language.onclick = () => { language.hash = location.hash }
})

addEventListener('DOMContentLoaded', () => {
  const panel = document.querySelector('#qubit')
  if (!panel) return
  const get = selector => document.querySelector(selector)
  const angle = get('#theta')
  const parts = [...panel.querySelectorAll('[data-part]')]
  const ticks = panel.querySelectorAll('.tick')
  const dial = get('.dial svg')
  const vector = get('#vector')
  const reading = get('#reading')
  const en = root.lang === 'en'
  const chapters = parts.map(button => document.getElementById(button.dataset.part))
  let selected, probability, timer
  panel.hidden = get('.explore').hidden = false

  function prepare() {
    clearTimeout(timer)
    get('#measure').disabled = false
    const degrees = Number(angle.value)
    const radians = degrees * Math.PI / 180
    selected = Math.min(parts.length - 1, Math.floor(degrees / 180 * parts.length))
    probability = Math.cos(radians / 2) ** 2
    const percent = Math.round(probability * 100)
    get('#degrees').textContent = 'θ = ' + degrees + '°'
    panel.style.setProperty('--p0', percent + '%')
    get('#zero').textContent = 'P(|0⟩) ' + percent + '%'
    get('#one').textContent = 'P(|1⟩) ' + (100 - percent) + '%'
    get('#chosen').textContent = parts[selected].textContent
    angle.setAttribute('aria-valuetext', degrees + '° · ' + parts[selected].textContent)
    vector.style.transform = 'rotate(' + degrees + 'deg)'
    get('#arc').setAttribute('d', 'M0 -35 A35 35 0 0 1 ' + 35*Math.sin(radians) + ' ' + -35*Math.cos(radians))
    parts.forEach((button,i) => {
      ticks[i].classList.toggle('current', i === selected)
      button.setAttribute('aria-pressed', i === selected)
    })
  }
  angle.oninput = prepare
  function choose(i) {
    angle.value = Math.round((i + .5) * 180 / parts.length)
    prepare()
  }
  parts.forEach((button,i) => { button.onclick = () => choose(i) })
  function point(event) {
    const {x,y} = new DOMPoint(event.clientX,event.clientY).matrixTransform(dial.getScreenCTM().inverse())
    if (Math.hypot(x,y) < 6) return
    angle.value = Math.round(Math.atan2(Math.abs(x),-y) * 180 / Math.PI)
    prepare()
  }
  dial.onpointerdown = event => {
    dial.setPointerCapture(event.pointerId)
    point(event)
  }
  dial.onpointermove = event => {
    if (dial.hasPointerCapture(event.pointerId)) point(event)
  }
  function showAll() {
    chapters.forEach(section => { section.hidden = false })
    reading.hidden = true
  }
  function navigate() {
    clearTimeout(timer)
    get('#measure').disabled = false
    const index = chapters.findIndex(section => '#' + section.id === location.hash)
    if (index >= 0) {
      showAll()
      choose(index)
      chapters[index].scrollIntoView()
    } else if (location.hash === '#qubit') prepare()
    else if (!location.hash) showAll()
  }
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      if (link.hash === location.hash) navigate()
    })
  })
  get('#all').onclick = showAll
  window.addEventListener('hashchange', navigate)
  get('#measure').onclick = () => {
    const bit = Number(angle.value) === 180 ? 1 : (Math.random() < probability ? 0 : 1)
    get('#measure').disabled = true
    vector.style.transform = 'rotate(' + bit * 180 + 'deg)'
    get('#arc').setAttribute('d','')
    timer = setTimeout(() => {
      chapters.forEach((section,i) => { section.hidden = i !== selected })
      history.replaceState(null, '', '#qubit')
      reading.hidden = false
      reading.querySelector('output').textContent = 'θ = ' + angle.value + '° · ' +
        (en ? 'Measurement' : 'Ölçüm') + ' → |' + bit + '⟩'
      get('#measure').disabled = false
      reveal(chapters[selected])
      reading.tabIndex = -1
      reading.focus({preventScroll:true})
      reading.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
    }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 720)
  }
  prepare()
  navigate()
})

function reveal(element) {
  element.classList.remove('arrive')
  requestAnimationFrame(() => element.classList.add('arrive'))
}

addEventListener('DOMContentLoaded', () => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      observer.unobserve(entry.target)
      reveal(entry.target)
    }
  }, {rootMargin:'0px 0px -5% 0px'})
  document.querySelectorAll('.plot polyline').forEach(line => line.setAttribute('pathLength','1'))
  document.querySelectorAll('.study,.job,.flow,section h2,.dial,.paper figure').forEach(item => observer.observe(item))
})
