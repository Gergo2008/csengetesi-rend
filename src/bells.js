const toMinutes = (text) => {
  const [h, m] = String(text).trim().split(':').map(Number)
  return h * 60 + (m || 0)
}

export const formatTime = (min) =>
  `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`

const pick = (obj, keys) => {
  const k = Object.keys(obj).find((key) => keys.includes(key.toLowerCase()))
  return k ? obj[k] : undefined
}

const normalizeLesson = (item) => {
  if (typeof item === 'string') {
    const [s, e] = item.split(/[-–]/)
    return { start: toMinutes(s), end: toMinutes(e) }
  }
  if (Array.isArray(item)) {
    return { start: toMinutes(item[0]), end: toMinutes(item[1]) }
  }
  return {
    start: toMinutes(pick(item, ['start', 'from', 'begin', 'kezdes', 'kezdete'])),
    end: toMinutes(pick(item, ['end', 'to', 'finish', 'vege', 'vége'])),
  }
}

// type: '45' | '40' | '35'
export const getLessons = (data, type) => {
  let source
  if (Array.isArray(data)) {
    source = data.find((d) => JSON.stringify(d).includes(type)) ?? data[0]
  } else {
    const key = Object.keys(data).find((k) => k.includes(type))
    source = key ? data[key] : Object.values(data)[0]
  }
  if (!Array.isArray(source)) {
    source = Object.values(source).find(Array.isArray) ?? []
  }
  return source.map(normalizeLesson).sort((a, b) => a.start - b.start)
}

export const getStatus = (lessons, now) => {
  if (!lessons.length) return 'Nincs adat.'

  if (now < lessons[0].start) {
    return `Tanítás előtt. Az <b>1.</b> óra kezdete: <b>${formatTime(lessons[0].start)}</b>`
  }

  for (let i = 0; i < lessons.length; i++) {
    const l = lessons[i]
    const next = lessons[i + 1]
    if (now >= l.start && now < l.end) {
      return `Óra van. A <b>${i + 1}.</b> óra vége: <b>${formatTime(l.end)}</b>`
    }
    if (next && now >= l.end && now < next.start) {
      return `Szünet van. A <b>${i + 2}.</b> óra következik: <b>${formatTime(next.start)}</b>-tól.`
    }
  }
  return 'Mára vége a tanításnak.'
}