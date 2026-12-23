const items = [
  [
    'Lattice Lab',
    'Options / 01',
    'Build up to ten option legs. Change volatility and time to expiry to see the effect on net delta and profit or loss.',
    '#ff3954',
  ],
  [
    'Trend Ledger',
    'Backtesting / 02',
    'Import monthly prices, test moving averages and trace each simulated trade back to its signal.',
    '#c1ed56',
  ],
  [
    'Tail Atlas',
    'Portfolio risk / 03',
    'Run 10,000 paths on your own history. Compare clustered losses with independent monthly draws.',
    '#af9bff',
  ],
]
const $ = (s) => document.querySelector(s)
let selected = 0,
  paused = matchMedia('(prefers-reduced-motion: reduce)').matches
function pause() {
  document.body.classList.toggle('paused', paused)
  $('#pause').textContent = paused ? 'Play motion' : 'Pause motion'
}
pause()
$('#pause').onclick = () => {
  paused = !paused
  pause()
}
function pick(i) {
  selected = (i + items.length) % items.length
  const [name, category, desc, color] = items[selected]
  const id = name.toLowerCase().replace(' ', '-')
  const href = 'https://prashant-ambati.github.io/' + id + '/'
  document.documentElement.style.setProperty('--p', color)
  $('#number').textContent = '0' + (selected + 1)
  $('#category').textContent = category
  $('#title').textContent = name
  $('#description').textContent = desc
  $('#title').href = $('#cover').href = $('#enter').href = href
  $('#case').href = href + 'showcase/'
  $('#paper').href = href + 'research.html'
  $('#screen').src = id + '.png'
  $('#screen').alt = name + ' workspace'
  $('#letters').replaceChildren()
  for (let j = 0; j < 3; j++) {
    const row = document.createElement('div')
    row.textContent = ((j === 1 ? 'Quantitative' : name) + ' ✳ ').repeat(10)
    $('#letters').append(row)
  }
  if (!paused)
    $('#cover').animate(
      [
        { opacity: 0.4, translate: '0 18px' },
        { opacity: 1, translate: '0 0' },
      ],
      { duration: 360, easing: 'ease-out' },
    )
  document
    .querySelectorAll('[data-id]')
    .forEach((b, j) => b.setAttribute('aria-pressed', String(j === selected)))
}
$('#stage').onpointermove = (e) => {
  if (paused || e.pointerType !== 'mouse') return
  const rect = $('#stage').getBoundingClientRect()
  $('#cover').style.setProperty(
    '--x',
    ((e.clientY - rect.top) / rect.height - 0.5) * -9 + 'deg',
  )
  $('#cover').style.setProperty(
    '--y',
    ((e.clientX - rect.left) / rect.width - 0.5) * 14 + 'deg',
  )
}
$('#prev').onclick = () => pick(selected - 1)
$('#next').onclick = () => pick(selected + 1)
document
  .querySelectorAll('[data-id]')
  .forEach((b) => (b.onclick = () => pick(+b.dataset.id)))
document.querySelectorAll('nav button').forEach(
  (b) =>
    (b.onclick = () => {
      document
        .querySelectorAll('nav button')
        .forEach((t) => t.setAttribute('aria-pressed', String(t === b)))
      document
        .querySelectorAll('article')
        .forEach(
          (a) =>
            (a.hidden =
              b.textContent !== 'All' && a.dataset.group !== b.textContent),
        )
    }),
)
pick(0)
