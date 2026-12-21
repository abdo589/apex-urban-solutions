const $ = (id) => document.getElementById(id),
  header = document.querySelector('header'),
  motion = matchMedia('(prefers-reduced-motion:reduce)')
function menu(open) {
  $('links').classList.toggle('open', open)
  $('menu').setAttribute('aria-expanded', open)
  $('menu').textContent = open ? '×' : '☰'
  if (open) $('links').querySelector('a').focus({preventScroll:true})
  header.classList.toggle('dark', open || scrollY > 35)
}
$('menu').onclick = () => menu(!$('links').classList.contains('open'))
header.addEventListener('click', (e) => {
  if (e.target.closest('a')) menu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('links').classList.contains('open')) {
    menu(false)
    $('menu').focus()
  }
})
document.addEventListener('click', (e) => {
  if (!header.contains(e.target) && $('links').classList.contains('open')) menu(false)
})
document.addEventListener('focusin', (e) => {
  if (!header.contains(e.target) && $('links').classList.contains('open')) menu(false)
})

let arabic = false
const studies = [
  ['00', 'Site overview', 'المخطط العام'],
  ['24', 'Courtyard', 'الفناء المشترك'],
  ['50', 'Interior', 'الداخل'],
]
let currentStudy = 0
function view() {
  if (!$('projects')) return
  const [frame, en, ar] = studies[currentStudy]
  const scene = $('project-shot')
  const url = 'assets/sequence/' + frame + '.webp'
  if (scene.getAttribute('src') !== url) scene.src = url
  scene.alt = arabic ? ar : en
  document.querySelectorAll('[data-frame]').forEach((item, i) => {
    item.setAttribute('aria-pressed', String(i === currentStudy))
    item.setAttribute('aria-label', studies[i][arabic ? 2 : 1])
  })
  $('zoom').setAttribute('aria-label', arabic ? 'تكبير الصورة' : 'Enlarge image')
  if ($('gallery').open) {
    $('detail').src = url
    $('detail').alt = scene.alt
    $('caption').textContent = scene.alt
  }
  if ($('study-caption'))
    $('study-caption').textContent = '0' + (currentStudy + 1) + ' / 03  ·  ' + (arabic ? ar : en)
  const next = studies[(currentStudy + 1) % studies.length]
  $('view').textContent = arabic ? next[2] : 'View ' + next[1].toLowerCase()
}
if ($('projects')) {
  function move(step) {
    currentStudy = (currentStudy + step + studies.length) % studies.length
    view()
  }
  $('view').onclick = () => move(1)
  $('zoom').onclick = () => {
    $('gallery').showModal()
    view()
  }
  $('dismiss').onclick = () => $('gallery').close()
  $('next').onclick = () => move(1)
  $('prev').onclick = () => move(-1)
  $('gallery').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') move(-1)
    if (e.key === 'ArrowRight') move(1)
  })
  document.querySelectorAll('[data-frame]').forEach(
    (item, i) =>
      (item.onclick = () => {
        currentStudy = i
        view()
      }),
  )
  {
    const panel = $('projects')
    let startX = 0,
      startY = 0
    panel.addEventListener(
      'touchstart',
      (e) => {
        startX = e.touches[0].clientX
        startY = e.touches[0].clientY
      },
      { passive: true },
    )
    panel.addEventListener(
      'touchend',
      (e) => {
        const dx = e.changedTouches[0].clientX - startX
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - startY) * 1.5)
          move(dx < 0 ? 1 : -1)
      },
      { passive: true },
    )
  }
  view()
}
$('lang').onclick = () => {
  arabic = !arabic
  try {
    localStorage.setItem('apex-lang', arabic ? 'ar' : 'en')
  } catch {}
  document.documentElement.lang = arabic ? 'ar' : 'en'
  document.body.dir = arabic ? 'rtl' : 'ltr'
  if (window.ScrollTrigger) requestAnimationFrame(() => ScrollTrigger.refresh())
  if ($('contact')) document.querySelector('form').dispatchEvent(new Event('input'))
  $('menu').setAttribute('aria-label', arabic ? 'القائمة' : 'Menu')
  document
    .querySelectorAll('[data-label]')
    .forEach((el) => el.setAttribute('aria-label', arabic ? el.dataset.label : el.dataset.default))
  $('lang').lang = arabic ? 'en' : 'ar'
  $('lang').textContent = arabic ? 'English' : 'العربية'
  document.querySelectorAll('[data-a]').forEach((n) => {
    n.dataset.en ??= n.textContent
    n.textContent = arabic ? n.dataset.a : n.dataset.en
  })
  view()
}
if ($('contact')) {
  const form = document.querySelector('form')
  const check = () => {
    const phone = form.elements.contact
    phone.setCustomValidity(
      phone.value.includes('@') || phone.value.replace(/[^0-9٠-٩]/g, '').length >= 7
        ? ''
        : arabic
          ? 'أدخل رقم هاتف أو بريد إلكتروني صالح'
          : 'Enter a phone number or email',
    )
    const body = form.elements.message
    body.setCustomValidity(body.value.trim() ? '' : arabic ? 'اكتب تفاصيل المشروع' : 'Enter project details')
  }
  form.addEventListener('input', () => {
    check()
    form.querySelector('output').textContent = ''
  })
  function inquiry() {
    return [...new FormData(form).values()]
      .map((v, i) => form.querySelectorAll('label span')[i].textContent + ' — ' + v.trim())
      .join('\n')
  }
  const output = form.querySelector('output')
  form.onsubmit = (e) => {
    e.preventDefault()
    check()
    if (!form.reportValidity()) return
    output.textContent = arabic
      ? 'إذا لم يفتح تطبيق البريد، انسخ الطلب وأرسله إلى info@apexurban.co'
      : 'If your email app does not open, copy the inquiry and email info@apexurban.co.'
    location.href =
      'mailto:info@apexurban.co?subject=' +
      encodeURIComponent(arabic ? 'طلب مشروع' : 'Project inquiry') +
      '&body=' +
      encodeURIComponent(inquiry())
  }
  form.querySelector('.copy').onclick = async () => {
    check()
    if (!form.reportValidity()) return
    const message = inquiry()
    try {
      await navigator.clipboard.writeText(message)
      output.textContent = arabic ? 'تم نسخ الطلب' : 'Inquiry copied'
    } catch {
      output.textContent = message
    }
  }
}
if ($('story')) initStory()
try {
  if (localStorage.getItem('apex-lang') === 'ar') $('lang').click()
} catch {}

function initStory() {
  const hero = $('hero')
  const markers = [0, 0.18, 0.42, 0.68, 0.88, 1]
  const stops = [0.15, 0.38, 0.64, 0.79, 1]
  const stages = ['Blueprint', 'Structure', 'Exterior', 'Detail', 'Interior']
  const names = ['المخطط', 'الهيكل', 'الواجهة', 'التفاصيل', 'الداخل']
  let active = 0
  let pin
  const buttons = stages.map((label, i) => {
    const button = document.createElement('button')
    const prefix = '0' + (i + 1) + ' '
    button.dataset.label = prefix + names[i]
    button.dataset.default = prefix + label
    button.setAttribute('aria-label', button.dataset.default)
    button.innerHTML = '0' + (i + 1) + ' <span data-a="' + names[i] + '">' + label + '</span>'
    button.onclick = () => seek(i)
    $('timeline').append(button)
    return button
  })
  function seek(i) {
    if (pin) scrollTo({ top: pin.start + stops[i] * (pin.end - pin.start), behavior: 'smooth' })
  }
  $('scroll').onclick = (e) => {
    if (pin && active < 4) {
      e.preventDefault()
      seek(active + 1)
    }
  }
  function render(progress) {
    const p = Math.min(1, Math.max(0, progress))
    const finish = smooth((p - 0.42) / 0.26)
    drawCommunity(p)
    $('photo').style.opacity = finish
    $('draft').style.opacity = 0.23 * (1 - finish)
    hero.style.setProperty('--grid', 1 - finish)
    $('room').style.opacity = lastDraw < 0 ? smooth((p - 0.88) / 0.12) : 0
    $('value').style.opacity = smooth((p - 0.68) / 0.04) * (1 - smooth((p - 0.84) / 0.04))
    flight(p)
    active = markers.slice(1, 5).filter((mark) => p >= mark).length
    buttons.forEach((button, i) => {
      button.classList.toggle('active', active === i)
      button.setAttribute('aria-pressed', String(active === i))
    })
    $('timeline').style.setProperty('--progress', 100 * p + '%')
  }
  const syncHeader = () =>
    header.classList.toggle(
      'dark',
      scrollY > hero.offsetHeight * 0.5 || $('links').classList.contains('open'),
    )
  addEventListener('scroll', syncHeader, { passive: true })
  syncHeader()
  if (!window.gsap || !window.ScrollTrigger) {
    $('timeline').hidden = true
    $('photo').style.opacity = 1
    $('draft').style.opacity = 0
    return
  }
  gsap.registerPlugin(ScrollTrigger)
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: reduce)', () => {
    render(0.68)
    fly.style.opacity = 0
  })
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const state = { p: 0 }
    render(0)
    const tween = gsap.to(state, {
      p: 1,
      ease: 'none',
      onUpdate: () => render(state.p),
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        pin: true,
        end: () => '+=' + Math.round(hero.offsetHeight * (innerWidth <= 768 ? 2.2 : 3.25)),
        scrub: 0.46,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    })
    pin = tween.scrollTrigger
    const layers = document.querySelector('.layers')
    gsap.fromTo(
      layers.firstElementChild,
      { clipPath: 'inset(0 98% 0 0)' },
      {
        clipPath: 'inset(0 0% 0 0)',
        ease: 'none',
        scrollTrigger: { trigger: layers, start: 'top 95%', end: 'top 35%', scrub: true },
      },
    )
    gsap.fromTo(
      layers.lastElementChild,
      { yPercent: 12 },
      {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: layers, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    )
    for (const node of document.querySelectorAll('.cards article,#process li')) {
      gsap.from(node, {
        y: 24,
        scrollTrigger: { trigger: node, start: 'top 99%', end: 'top 82%', scrub: true },
      })
    }
    return () => {
      pin = null
      started = false
      images.clear()
    }
  })
}
