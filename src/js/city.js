import { debounce } from '../utils'

const API_ENDPOINT = 'https://data-api.oxilor.com/rest/search-regions?searchTerm='
const API_TOKEN = 'Bearer mYGktKUIdxId-rhQKwxuWhMHjoASB1'

const DOM = {
  cityInput: document.querySelector('.js-city-input'),
  cityInputSearch: document.querySelector('.js-city-input-search'),
  cityList: document.querySelector('.js-city-list'),
  cityInputSearchClear: document.querySelector('.js-city-input-search-clear')
}

const debouncedGetCity = debounce(getCity, 500)

DOM.cityList.addEventListener('click', (e) => {
  const item = e.target.closest('.js-city-item')
  if (item) {
    const cityName = item.querySelector('.form-field-container__item-city')
    if (cityName) {
      DOM.cityInput.value = cityName.textContent.trim()
      DOM.cityInput.classList.remove('active')
      DOM.cityInputSearch.value = ''
      DOM.cityInput.dispatchEvent(new Event('change', { bubbles: true }))
    }
  }
})

DOM.cityInputSearch.addEventListener('input', (e) => {
  const value = e.target.value.trim()
  if (value.length > 0) {
    debouncedGetCity(value)
  }
})

DOM.cityInputSearchClear.addEventListener('click', () => {
  DOM.cityInputSearch.value = ''
  DOM.cityInputSearch.focus()
})

async function getCity(searchTerm) {
  if (searchTerm.length === 0) return
  
  try {
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': API_TOKEN
    }
    
    const response = await fetch(`${API_ENDPOINT}${encodeURIComponent(searchTerm)}`, { headers })
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const result = await response.json()

    if (!Array.isArray(result) || result.length === 0) {
      DOM.cityList.innerHTML = `
        <div class="form-field-container__item form-field-container__item--empty">
          Ничего не найдено
        </div>
      `
      return
    }

    DOM.cityList.innerHTML = result.map(item => {
      const cityDiv = document.createElement('div')
      const regionDiv = document.createElement('div')
      cityDiv.textContent = item.name || ''
      regionDiv.textContent = item.parentRegions?.[0]?.name || ''
      
      return `
        <div class="form-field-container__item js-city-item">
          <div class="form-field-container__item-city">${cityDiv.innerHTML}</div>
          <div class="form-field-container__item-region">${regionDiv.innerHTML}</div>
        </div>
      `
    }).join('')

  } catch (error) {
    console.error('Ошибка при загрузке городов:', error)
    DOM.cityList.innerHTML = `
      <div class="form-field-container__item form-field-container__item--empty">
        Ошибка загрузки. Попробуйте позже.
      </div>
    `
  }
}