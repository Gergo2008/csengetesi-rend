import { getLessons, getStatus, formatTime } from './bells.js'

const TYPES = [
  { value: '45', label: "Normál(45')" },
  { value: '40', label: "Rövidített(40')" },
  { value: '35', label: "Rövidített(35')" },
]

const state = { data: null, type: '45' }

export const update = () => {
  const clock = document.querySelector('#clock')
  const status = document.querySelector('#status')
  if (!clock || !status) return

  const now = new Date()
  const nowMin = now.getHours() * 60 + now.getMinutes()
  clock.textContent = formatTime(nowMin)
  status.innerHTML = state.data
    ? getStatus(getLessons(state.data, state.type), nowMin)
    : 'Betöltés...'
}

export const renderApp = (data) => {
  if (data) state.data = data

  document.querySelector('#app').innerHTML = `
    <div class="card">
      <div class="types">
        ${TYPES.map(
          (t) => `
          <label>
            <input type="radio" name="type" value="${t.value}" ${t.value === state.type ? 'checked' : ''} />
            ${t.label}
          </label>`
        ).join('')}
      </div>
      <div class="clock" id="clock"></div>
      <p class="status" id="status"></p>
      <button id="refresh">Frissítés</button>
    </div>
  `

  document.querySelectorAll('input[name="type"]').forEach((radio) =>
    radio.addEventListener('change', (e) => {
      state.type = e.target.value
      update()
    })
  )

  document
    .querySelector('#refresh')
    .addEventListener('click', () => document.dispatchEvent(new CustomEvent('refresh-data')))

  update()
}