// World coordinates and the first camera match the compound's Blender scene.
const surface = document.getElementById('model'),
  ctx = surface.getContext('2d')
const smooth = (t) => {
  t = Math.min(1, Math.max(0, t))
  return t * t * (3 - 2 * t)
}
const blocks = [
  [0, 0, 4],
  [-20, 0, 3],
  [20, 0, 3],
  [-20, -20, 4],
  [20, -20, 3],
  [-20, -40, 2],
  [20, -40, 2],
]
let completedPlan = false
function drawCommunity(p) {
  const opacity = 1 - smooth((p - 0.42) / 0.26)
  surface.style.opacity = opacity
  if (!opacity) return
  const w = surface.clientWidth,
    h = surface.clientHeight,
    dpr = Math.min(2, devicePixelRatio)
  if (surface.width !== Math.round(w * dpr) || surface.height !== Math.round(h * dpr)) {
    surface.width = Math.round(w * dpr)
    surface.height = Math.round(h * dpr)
    completedPlan = false
  }
  // The geometry is fixed while the facade develops. Animate opacity alone.
  if (p >= 0.42 && completedPlan) return
  completedPlan = p >= 0.42
  ctx.resetTransform()
  ctx.clearRect(0, 0, surface.width, surface.height)
  const orbit = smooth((p - 0.15) / 0.27),
    angle = 0.27 + 0.42 * orbit
  const eye = [93 * Math.sin(angle), -93 * Math.cos(angle), 88 - 44.42 * orbit]
  const yaw = Math.atan2(eye[0], -17 - eye[1])
  const distance = Math.hypot(eye[0], eye[1] + 17)
  const pitch = Math.atan2(eye[2] - 4.2, distance)
  const scale = Math.max(w / 768, h / 432),
    mobile = w <= h
  const k = mobile ? Math.max(w / 768, (0.44 * h) / 432) / scale : 1
  const offset = (w - 768 * scale) * 0.84
  const originX = mobile ? (w - 768 * scale * k) * 0.7 : offset
  const originY = mobile ? h * 0.3 - 216 * scale * k : (h - 432 * scale) / 2
  ctx.setTransform(dpr * scale * k, 0, 0, dpr * scale * k, dpr * originX, dpr * originY)
  function project([x, y, z]) {
    x -= eye[0]
    y -= eye[1]
    z -= eye[2]
    const forward = -x * Math.sin(yaw) + y * Math.cos(yaw)
    const focal =
      (490.667 + (mobile ? 27 : 58) * (1 - orbit)) / (forward * Math.cos(pitch) - z * Math.sin(pitch))
    return [
      503.04 + (mobile ? -22 : 22) * (1 - orbit) + focal * (x * Math.cos(yaw) + y * Math.sin(yaw)),
      216 - focal * (forward * Math.sin(pitch) + z * Math.cos(pitch)),
    ]
  }
  function path(points, color = '#82bedc', width = 0.6, fill) {
    ctx.beginPath()
    points.forEach((pt, i) => (i ? ctx.lineTo(...project(pt)) : ctx.moveTo(...project(pt))))
    if (fill) {
      ctx.fillStyle = fill
      ctx.fill()
    }
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.stroke()
  }
  function rect(x, y, z, a, b, color, width, fill) {
    path(
      [
        [x - a, y - b, z],
        [x + a, y - b, z],
        [x + a, y + b, z],
        [x - a, y + b, z],
        [x - a, y - b, z],
      ],
      color,
      width,
      fill,
    )
  }
  // Thin setbacks and survey ticks stay in the same world space as the buildings.
  const progress = smooth(p / 0.18)
  const cyan = '#a3d3ec',
    sky = '#d2f1ff',
    amber = '#ffc07a'
  ctx.save()
  ctx.globalAlpha = 0.65 - 0.38 * orbit
  for (let x = -40; x <= 40; x += 5) {
    path(
      [
        [x, -56, 0],
        [x, 22, 0],
      ],
      '#7fabc570',
      0.36,
    )
    path(
      [
        [-40, x - 17, 0],
        [40, x - 17, 0],
      ],
      '#7fabc570',
      0.36,
    )
  }
  for (const x of [-36, -20, 0, 20, 36]) {
    path(
      [
        [x, -55, 0],
        [x, 24, 0],
      ],
      cyan,
      0.36,
    )
    path(
      [
        [x - 0.7, 20, 0],
        [x + 0.7, 22, 0],
      ],
      sky,
      0.83,
    )
  }
  path(
    [
      [-40, 21, 0],
      [40, 21, 0],
    ],
    cyan,
    0.63,
  )
  for (const y of [-53, -40, -20, 0, 19]) {
    path(
      [
        [-40, y, 0],
        [38, y, 0],
      ],
      cyan,
      0.36,
    )
    path(
      [
        [-39, y - 0.8, 0],
        [-37, y + 0.8, 0],
      ],
      sky,
      0.83,
    )
  }
  path(
    [
      [-38, -56, 0],
      [-38, 22, 0],
    ],
    cyan,
    0.63,
  )
  ctx.restore()
  rect(0, -17, 0, 36, 36, '#91b2c9', 0.74)
  rect(0, -17, 0, 35, 35, '#86aec7', 0.42)
  rect(0, -20, 0, 1.15, 9, sky, 1, '#327fa4a6')
  for (const side of [-1, 1]) {
    rect(7 * side, -20, 0, 2.5, 9.5, '#b2dc97', 0.8, '#95bc7433')
    for (let i = 0; i < 14; i++) rect(2.65 * side, -10 - i * 1.59, 0, 1.34, 0.67, cyan, 0.37)
    for (let i = 0; i < 9; i++) {
      const x = 10 * side,
        y = -10 - 4 * i
      path(
        Array.from({ length: 25 }, (_, n) => {
          const r = n % 2 ? 1 : 1.6
          return [x + r * Math.cos((n * Math.PI) / 12), y + r * Math.sin((n * Math.PI) / 12), 0]
        }),
        '#d1ecaa',
        0.58,
        '#86ad6b44',
      )
    }
  }
  for (const [x, y, count] of blocks) {
    rect(x, y, 0, 8.4, 8.4, cyan, 0.65, '#112f43e3')
    ctx.save()
    if (progress < 1) ctx.setLineDash([82 + 120 * progress, 14 * (1 - progress)])
    ctx.shadowBlur = 5 * dpr
    ctx.shadowColor = '#64c4ff'
    rect(x, y, 0, 8.4, 8.4, sky, 1.1)
    ctx.restore()
    rect(x, y, 0, 7, 7, sky, 0.9, '#16374cd0')
    // Stair core, party walls, openings and floor planning lines
    rect(x, y, 0, 1.25, 3, cyan, 0.55)
    for (let i = -5; i <= 5; i++)
      path(
        [
          [x - 1.25, y + i * 0.48, 0],
          [x + 1.25, y + i * 0.48, 0],
        ],
        cyan,
        0.34,
      )
    for (const side of [-1, 1]) {
      const X = (dx) => x + side * dx
      for (let i = -1; i <= 1; i += 2) {
        path(
          [
            [X(1.25), y + i * 6.9, 0],
            [X(1.25), y + i * 4.4, 0],
          ],
          sky,
          0.8,
        )
        path(
          [
            [X(1.25), y + i * 3, 0],
            [X(4), y + i * 3, 0],
            [X(4), y + i * 5.4, 0],
          ],
          cyan,
          0.67,
        )
        path(
          [
            [X(5.25), y + i * 3, 0],
            [X(7), y + i * 3, 0],
          ],
          sky,
          0.68,
        )
        path(
          [
            [X(4), y + i * 3, 0],
            [X(4), y + i * 1.8, 0],
          ],
          cyan,
          0.44,
        )
        path(
          Array.from({ length: 9 }, (_, n) => [
            X(4 + 1.2 * Math.sin((n * Math.PI) / 16)),
            y + i * (3 - 1.2 * Math.cos((n * Math.PI) / 16)),
            0,
          ]),
          cyan,
          0.34,
        )
        rect(X(2.65), y + i * 5.83, 0, 0.88, 0.84, cyan, 0.32)
        rect(X(5.6), y + i * 5.4, 0, 0.98, 1.18, cyan, 0.34)
      }
      path(
        [
          [X(2.6), y, 0],
          [X(7), y, 0],
        ],
        sky,
        0.72,
      )
      for (let i = -6; i <= 6; i += 3) rect(X(7), y + i, 0, 0.18, 0.18, sky, 0.4, '#a2d0ef')
    }
    const floors = count * smooth((p - 0.18) / 0.24)
    for (let j = 0; j < floors; j++) {
      const z = 4 * j,
        top = 4 * Math.min(floors, j + 1)
      for (let i = -5; i <= 5; i++) {
        const a = i * 1.38
        path(
          [
            [x + a, y - 7, z],
            [x + a, y - 7, top],
          ],
          sky,
          0.44,
        )
        path(
          [
            [x + 7, y + a, z],
            [x + 7, y + a, top],
          ],
          sky,
          0.44,
        )
      }
      rect(x, y, Math.max(z, top - 0.45), 8.4, 8.4, amber, 0.65)
      rect(x, y, top, 8.4, 8.4, sky, 1, '#183b55aa')
      if (j === count - 1) rect(x, y, top + 0.8, 4, 3, sky, 0.7)
    }
  }
}
// Keep the compressed sequence locally, with only nearby images actively decoded.
const fly = document.createElement('canvas')
fly.id = 'flight'
fly.setAttribute('aria-hidden', 'true')
surface.before(fly)
const screen2d = fly.getContext('2d', { alpha: false })
const localFile = location.protocol === 'file:'
const network = navigator.connection
const constrained = network?.saveData || ['slow-2g', '2g', '3g'].includes(network?.effectiveType)
const hd = !constrained && innerWidth * devicePixelRatio > 900 && (navigator.deviceMemory || 8) >= 4
const source = hd ? 'sequence' : 'community'
const images = new Map(),
  bytes = new Map(),
  loading = new Set()
let target = 0,
  op = 0,
  lastDraw = -1,
  scheduled = false,
  direction = 1,
  started = false
const pathFor = (i) => 'assets/' + source + '/' + String(i).padStart(2, '0') + '.webp'
const radius = hd ? 5 : 7
function decode(i) {
  if (images.has(i) || !bytes.has(i)) return
  const image = new Image()
  const url = localFile ? pathFor(i) : URL.createObjectURL(bytes.get(i))
  images.set(i, image)
  image.onload = () => {
    if (!localFile) URL.revokeObjectURL(url)
    if (Math.abs(i - target) <= 1) queueFrame()
  }
  image.onerror = () => {
    if (!localFile) URL.revokeObjectURL(url)
    images.delete(i)
    bytes.delete(i)
  }
  image.src = url
}
async function fetchFrame(i) {
  if (localFile) {
    bytes.set(i, true)
    if (Math.abs(target - i) < radius) decode(i)
    return
  }
  loading.add(i)
  try {
    const response = await fetch(pathFor(i), { priority: Math.abs(i - target) < 2 ? 'high' : 'low' })
    if (!response.ok) throw Error('Frame unavailable')
    bytes.set(i, await response.blob())
    if (Math.abs(i - target) < radius) decode(i)
  } catch {
    // An unavailable image cannot block the poster or the rest of the sequence.
    bytes.set(i, null)
    if (hd) {
      try {
        const fallback = await fetch('assets/community/' + String(i).padStart(2, '0') + '.webp')
        if (fallback.ok) {
          bytes.set(i, await fallback.blob())
          if (Math.abs(target - i) < radius) decode(i)
        }
      } catch {}
    }
  } finally {
    loading.delete(i)
    pump()
  }
}
function pump() {
  if (!started || motion.matches || document.hidden) return
  const center = Math.round(target)
  const slots = constrained ? 2 : 4
  const reach = constrained ? 4 : 50
  for (let step = 0; step <= reach && loading.size < slots; step++) {
    for (const i of [center + direction * step, center - direction * step]) {
      if (i < 0 || i > 50 || loading.has(i)) continue
      if (bytes.has(i)) {
        if (bytes.get(i) && Math.abs(i - target) < radius) decode(i)
      } else if (loading.size < slots) fetchFrame(i)
    }
  }
}
function queueFrame() {
  if (scheduled) return
  scheduled = true
  requestAnimationFrame(() => {
    scheduled = false
    if (!op || motion.matches) return
    const i = Math.floor(target)
    const a = images.get(i),
      b = images.get(i + 1)
    if (!a?.naturalWidth) return
    const key = b?.naturalWidth ? target : i
    if (lastDraw !== key) {
      const width = hd ? (key === 0 || key === 50 || key === 24 ? 1920 : 1280) : 768
      if (fly.width !== width) {
        fly.width = width
        fly.height = (width * 9) / 16
      }
      screen2d.drawImage(a, 0, 0, fly.width, fly.height)
      if (key > i) {
        screen2d.globalAlpha = key - i
        screen2d.drawImage(b, 0, 0, fly.width, fly.height)
        screen2d.globalAlpha = 1
      }
      lastDraw = key
    }
    fly.style.opacity = op
    if (op === 1) document.getElementById('room').style.opacity = 0
  })
}
function flight(p) {
  op = smooth((p - 0.42) / 0.26)
  if (motion.matches) {
    fly.style.opacity = 0
    return
  }
  const next = Math.max(0, Math.min(50, p < 0.88 ? (25 * (p - 0.68)) / 0.2 : 25 + (25 * (p - 0.88)) / 0.12))
  if (next !== target) direction = Math.sign(next - target)
  target = next
  if (p >= 0.18) started = true
  if (!op) fly.style.opacity = 0
  if (!started) return
  for (const i of images.keys()) if (Math.abs(target - i) > radius) images.delete(i)
  for (const i of [Math.floor(target), Math.ceil(target)]) if (bytes.get(i)) decode(i)
  pump()
  if (op) queueFrame()
}
document.addEventListener('visibilitychange', pump)
window.addEventListener('online', () => {
  for (const [frame, data] of bytes) if (!data) bytes.delete(frame)
  pump()
})
