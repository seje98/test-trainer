import { debounce } from '../utils'

const DADATA_URL = "https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/address"
const DADATA_TOKEN = "d872d95dc7d44f824d99ca353a238539932d16c3"

const addressInput = document.querySelector('.js-address-input')
const addressList = document.querySelector('.js-address-list')

const debouncedGetAddress = debounce(getAddress, 500)

addressInput.addEventListener('input', () => {
  const query = addressInput.value.trim()
  
  addressInput.classList.toggle('active', query.length > 0)

  if (query.length > 0) {
    debouncedGetAddress(query)
  } else {
    addressList.innerHTML = ''
  }
})

addressList.addEventListener('click', (e) => {
  const item = e.target.closest('.js-address-item')
  if (item) {
    addressInput.value = item.textContent.trim()
    addressInput.classList.remove('active')
    addressInput.dispatchEvent(new Event('change', { bubbles: true }))
  }
})

async function getAddress(query) {
  try {
    const response = await fetch(DADATA_URL, { 
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Authorization": `Token ${DADATA_TOKEN}`
      },
      body: JSON.stringify({ query })
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()

    if (!result.suggestions || result.suggestions.length === 0) {
      addressList.innerHTML = `
        <div class="form-field-container-address__item form-field-container-address__item--empty">
          Ничего не найдено
        </div>
      `
      return
    }

    addressList.innerHTML = result.suggestions.map(item => {
      const div = document.createElement('div')
      div.textContent = item.value
      return `<div class="form-field-container-address__item js-address-item">${div.innerHTML}</div>`
    }).join('')

  } catch (error) {
    console.error('Ошибка при загрузке адресов:', error)
    addressList.innerHTML = `
      <div class="form-field-container-address__item form-field-container-address__item--empty">
        Ошибка загрузки. Попробуйте позже.
      </div>
    `
  }
}