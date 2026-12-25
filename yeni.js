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
