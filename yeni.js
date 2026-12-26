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

// Restart the entrance when an item returns to the viewport.
addEventListener('DOMContentLoaded', () => {
  if (!('IntersectionObserver' in window)) return
  const observer = new IntersectionObserver(entries => {
    for (const {target,isIntersecting} of entries) {
      target.classList.toggle('arrive',isIntersecting)
    }
  }, {rootMargin:'0px 0px -4% 0px'})
  document.querySelectorAll('.plot polyline,.plot path').forEach(line => line.setAttribute('pathLength','1'))
  const selectors = [
    '.identity','.intro','.assembly','section h2','.study','.job','.event','.project','.events-title',
    '.course','.print','.paper h1','.paper h2','.paper p','.flow','.paper figure','footer'
  ]
  for (const element of document.querySelectorAll(selectors.join(','))) observer.observe(element)
  document.querySelectorAll('.flow li').forEach((item,index) => item.style.setProperty('--order',index))
})

addEventListener('DOMContentLoaded', () => {
  const viewer = document.querySelector('#viewer')
  if (!viewer?.showModal) return
  const photo = viewer.querySelector('img')
  for (const link of document.querySelectorAll('.print')) {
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
