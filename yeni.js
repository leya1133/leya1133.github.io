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
  document.querySelectorAll('.study,.job,.flow,section h2,.assembly,.paper figure').forEach(item => observer.observe(item))
})

addEventListener('DOMContentLoaded', () => {
  const viewer = document.querySelector('#viewer')
  if (!viewer?.showModal) return
  const photo = viewer.querySelector('img')
  for (const link of document.querySelectorAll('.sphere')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return
      event.preventDefault()
      photo.src = link.href
      photo.alt = link.querySelector('img').alt
      viewer.setAttribute('aria-label', photo.alt)
      viewer.showModal()
    })
  }
  viewer.querySelector('button').onclick = () => viewer.close()
  viewer.onclick = event => {
    if (event.target === viewer) viewer.close()
  }
})

document.addEventListener('click', event => {
  const step = event.target.closest('.pager [data-step]')
  root.style.setProperty('--slide', step?.dataset.step === '-1' ? '-14px' : '14px')
})
