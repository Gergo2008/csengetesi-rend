import './style.css'
import { getData } from './getData.js'
import { renderApp, update } from './render.js'

const URL = 'https://raw.githubusercontent.com/mkatay/json_bells/refs/heads/main/rules'

renderApp(null)
getData(URL, renderApp)

document.addEventListener('refresh-data', () => getData(URL, renderApp))
setInterval(update, 1000)