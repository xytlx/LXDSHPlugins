function pictureTools(React, h, tr, modified) {
  const [image, setImage] = React.useState(null),
    [zones, setZones] = React.useState([]),
    [mask, toggle] = React.useState(false)
  const ref = React.useRef(null),
    start = React.useRef(null)
  const paint = (canvas, boxes, preview) => {
    canvas.width = image.width
    canvas.height = image.height
    const g = canvas.getContext('2d')
    g.drawImage(image, 0, 0)
    for (const { x, y, w, h, hide } of boxes)
      if (hide) {
        g.fillStyle = '#000'
        g.fillRect(x, y, w, h)
      }
    if (preview) {
      g.lineWidth = Math.max(2, image.width / 340)
      g.strokeStyle = '#087cef'
      g.font = 'bold ' + Math.max(16, image.width / 36) + 'px sans-serif'
      boxes
        .filter((b) => !b.hide)
        .forEach(({ x, y, w, h }, i) => {
          g.strokeRect(x, y, w, h)
          g.fillStyle = '#0757bf'
          g.fillText(String(i + 1), x + 6, y + Math.max(20, image.width / 32))
        })
    }
  }
  React.useEffect(() => {
    if (ref.current && image) paint(ref.current, zones, true)
  }, [image, zones])
  React.useEffect(() => () => image?.close(), [image])
  function point(e) {
    const c = ref.current,
      r = c.getBoundingClientRect()
    return [
      Math.floor(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * c.width),
      Math.floor(Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) * c.height),
    ]
  }
  function box(e) {
    const [x, y] = start.current,
      [a, b] = point(e)
    return {
      x: Math.min(x, a),
      y: Math.min(y, b),
      w: Math.abs(a - x),
      h: Math.abs(b - y),
      hide: mask,
    }
  }
  async function open(file) {
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > 33554432) throw Error()
    const bitmap = await createImageBitmap(file)
    if (bitmap.width * bitmap.height > 24000000 || Math.max(bitmap.width, bitmap.height) > 24576) {
      bitmap.close()
      throw Error()
    }
    setImage(bitmap)
    setZones([])
    toggle(false)
  }
  const panel =
    image &&
    h(
      'div',
      null,
      h(
        'div',
        { className: 'bar' },
        h('button', { onClick: () => toggle(false), 'aria-pressed': !mask }, tr('Crop', '选区')),
        h(
          'button',
          { onClick: () => toggle(true), 'aria-pressed': mask },
          tr('Redact', '实色遮挡'),
        ),
        h(
          'button',
          {
            onClick: () => {
              setZones(zones.slice(0, -1))
              modified()
            },
          },
          tr('Undo', '撤销'),
        ),
        zones.filter((z) => !z.hide).length + tr(' selected', ' 个选区'),
      ),
      h(
        'div',
        { style: { maxHeight: '25vh', overflow: 'auto' } },
        h('canvas', {
          ref,
          style: { width: '100%', touchAction: 'none', cursor: 'crosshair' },
          onPointerDown: (e) => {
            start.current = point(e)
            ref.current.setPointerCapture(e.pointerId)
          },
          onPointerMove: (e) => {
            if (start.current) paint(ref.current, [...zones, box(e)], true)
          },
          onPointerCancel: () => {
            start.current = null
            paint(ref.current, zones, true)
          },
          onPointerUp: (e) => {
            if (!start.current) return
            const z = box(e)
            start.current = null
            if (z.w && z.h && zones.length < 80) {
              setZones([...zones, z])
              modified()
            } else paint(ref.current, zones, true)
          },
        }),
      ),
    )
  async function exportAll() {
    const selected = zones.filter((z) => !z.hide)
    if (!selected.length || selected.reduce((n, z) => n + z.w * z.h, 0) > 48000000)
      throw Error(tr('Select a smaller area first.', '请先圈选适当大小的区域。'))
    const canvas = document.createElement('canvas'),
      out = []
    paint(canvas, zones, true)
    async function encode(x, y, w, h, k = 1) {
      const c = document.createElement('canvas')
      c.width = Math.max(1, Math.floor(w * k))
      c.height = Math.max(1, Math.floor(h * k))
      c.getContext('2d').drawImage(canvas, x, y, w, h, 0, 0, c.width, c.height)
      const b = await new Promise((done) => c.toBlob(done, 'image/png'))
      if (!b) throw Error()
      out.push(b)
    }
    await encode(
      0,
      0,
      image.width,
      image.height,
      Math.min(1, 1440 / Math.max(image.width, image.height)),
    )
    paint(canvas, zones, false)
    for (const z of selected) await encode(z.x, z.y, z.w, z.h)
    return out
  }
  return {
    panel,
    open,
    ready: !!image,
    exportAll,
    reset() {
      setImage(null)
      setZones([])
    },
  }
}
