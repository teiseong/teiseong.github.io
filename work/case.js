const lang = new URLSearchParams(location.search).get('lang') || navigator.language
const ko = lang.startsWith('ko')
if (ko) {
  document.documentElement.lang = 'ko'
  for (const el of document.querySelectorAll('[data-ko]')) el.textContent = el.dataset.ko
  document.title = document.querySelector('h1').textContent + ' — 태성'
  const toggle = document.getElementById('language')
  toggle.href = '?lang=en'
  toggle.lang = 'en'
  toggle.textContent = 'English'
}
for (const link of document.querySelectorAll('a[href^="/"]')) link.search = '?lang=' + (ko ? 'ko' : 'en')
