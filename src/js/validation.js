import { regExpPhone, regExpDate } from '../utils'

const CONFIG = {
  endpoint: '/',
  namePattern: /^[а-яА-ЯёЁa-zA-Z\s-]+$/,
  minNameLength: 2,
  maxNameLength: 50
}

const DOM = {
  form: document.querySelector('.js-form'),
  saveButton: document.querySelector('.js-save-button'),
  dropdownInputs: document.querySelectorAll('.js-dropdown-input'),
  genderItems: document.querySelectorAll('.js-gender-item'),
  inputs: {
    lastName: document.querySelector('.js-last-name-input'),
    firstName: document.querySelector('.js-first-name-input'),
    middleName: document.querySelector('.js-middle-name-input'),
    gender: document.querySelector('.js-gender-input'),
    city: document.querySelector('.js-city-input'),
    address: document.querySelector('.js-address-input'),
    birthDate: document.querySelector('.js-birth-date-input'),
    phone: document.querySelector('.js-phone-input')
  }
}

new IMask(DOM.inputs.phone, {
  mask: '+{7}(000)000-00-00',
  lazy: false
})

DOM.saveButton.addEventListener('click', async (e) => {
  e.preventDefault()

  if (validateForm()) {
    console.log('Форма валидна, отправляем данные')

    const formData = new FormData(DOM.form)
    const data = Object.fromEntries(formData)
    console.log('Данные формы:', data)

    // try {
    //   const response = await fetch(CONFIG.endpoint, {
    //     method: 'POST',
    //     body: formData
    //   })
    //   if (!response.ok) {
    //     throw new Error(`HTTP error! status: ${response.status}`)
    //   }
    //   const result = await response.json()
    //   console.log('result', result)
    // } catch (error) {
    //   console.error('Ошибка:', error)
    // }
  } else {
    console.log('Форма содержит ошибки')
  }
})

DOM.genderItems.forEach(item => {
  item.addEventListener('click', () => {
    DOM.inputs.gender.value = item.textContent.trim()
    DOM.inputs.gender.classList.remove('active')
    validateForm()
  })
})

DOM.dropdownInputs.forEach(input => {
  input.addEventListener('click', () => {
    input.classList.toggle('active')
  })
})

document.addEventListener('click', (event) => {
  DOM.dropdownInputs.forEach(input => {
    const container = input.closest('.form-field-container__wrapper')
    
    if (input !== event.target && !container.contains(event.target)) {
      input.classList.remove('active')
    }
  })
})

DOM.inputs.lastName.addEventListener('input', validateForm)
DOM.inputs.firstName.addEventListener('input', validateForm)
DOM.inputs.middleName.addEventListener('input', validateForm)
DOM.inputs.birthDate.addEventListener('change', validateForm)
DOM.inputs.city.addEventListener('change', validateForm)
DOM.inputs.address.addEventListener('change', validateForm)
DOM.inputs.phone.addEventListener('input', validateForm)

const validators = {
  name: (value) => {
    const trimmed = value.trim()
    return trimmed.length >= CONFIG.minNameLength && 
           trimmed.length <= CONFIG.maxNameLength && 
           CONFIG.namePattern.test(trimmed)
  },
  required: (value) => value.trim().length > 0,
  date: (value) => regExpDate.test(value),
  phone: (value) => regExpPhone.test(value)
}

function validateForm() {
  const isValid = 
    validators.name(DOM.inputs.lastName.value) &&
    validators.name(DOM.inputs.firstName.value) &&
    validators.name(DOM.inputs.middleName.value) &&
    validators.required(DOM.inputs.gender.value) &&
    validators.date(DOM.inputs.birthDate.value) &&
    validators.phone(DOM.inputs.phone.value) &&
    validators.required(DOM.inputs.city.value) &&
    validators.required(DOM.inputs.address.value)

  DOM.saveButton.disabled = !isValid
  return isValid
}