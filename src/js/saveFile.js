const CONFIG = {
  maxFileSize: 10 * 1024 * 1024, // 10MB
  allowedTypes: ['image/jpeg', 'image/jpg', 'image/png'],
  apiEndpoint: '/'
}

const avatarUpload = document.getElementById('avatar-upload')
const photoUploadArea = document.querySelector('.photo-upload')
const avatarPreviews = document.querySelectorAll('.js-avatar-preview')
const photoUploadText = document.querySelector('.photo-upload__text')
const photoUploadSettings = document.querySelector('.photo-upload__settings')
const photoUploadEdit = document.querySelector('.js-photo-upload-edit')
const photoUploadDelete = document.querySelector('.js-photo-upload-delete')

avatarUpload.addEventListener('change', function(e) {
  const file = e.target.files[0]
  if (file) {
    handleImageUpload(file)
  }
})

photoUploadArea.addEventListener('dragover', function(e) {
  e.preventDefault()
  photoUploadArea.classList.add('drag-over')
})

photoUploadArea.addEventListener('dragleave', function(e) {
  e.preventDefault()
  photoUploadArea.classList.remove('drag-over')
})

photoUploadArea.addEventListener('drop', function(e) {
  e.preventDefault()
  photoUploadArea.classList.remove('drag-over')
  
  const files = e.dataTransfer.files
  if (files.length > 0) {
    const file = files[0]
    handleImageUpload(file)
    
    const dataTransfer = new DataTransfer()
    dataTransfer.items.add(file)
    avatarUpload.files = dataTransfer.files
  }
})

photoUploadEdit.addEventListener('click', function() {
  avatarUpload.click()
})

photoUploadDelete.addEventListener('click', function() {
  avatarUpload.value = ''
  avatarPreviews.forEach(preview => {
    preview.style.backgroundImage = ''
    preview.classList.remove('has-image')
  })
  photoUploadArea.classList.remove('has-image')
  photoUploadSettings.classList.add('hidden')
})

function validateFile(file) {
  if (!CONFIG.allowedTypes.includes(file.type)) {
    showError('Пожалуйста, выберите файл в формате JPEG, JPG или PNG.')
    return false
  }

  if (file.size > CONFIG.maxFileSize) {
    showError('Размер файла не должен превышать 10 МБ.')
    return false
  }

  return true
}

function showError(message) {
  alert(message)
  
  avatarUpload.value = ''
}

function handleImageUpload(file) {
  if (!validateFile(file)) return

  const reader = new FileReader()
  
  reader.onload = function(e) {
    const imageData = e.target.result
    
    avatarPreviews.forEach(preview => {
      preview.style.backgroundImage = `url(${imageData})`
      preview.classList.add('has-image')
    })
    photoUploadArea.classList.add('has-image')
    photoUploadSettings.classList.remove('hidden')
    
    uploadAvatarToServer(file)
  }
  
  reader.onerror = function() {
    showError('Ошибка при чтении файла.')
  }

  reader.readAsDataURL(file)
}

async function uploadAvatarToServer(file) {
  try {
    const formData = new FormData()
    formData.append('avatar', file)
    formData.append('userId', '123')

    // данные которые улетят на бэк
    for (const [key, value] of formData) {
      console.log(`${key}: ${value}`);
    }

    // const response = await fetch(CONFIG.apiEndpoint, {
    //   method: 'POST',
    //   body: formData
    // })
    
    // if (!response.ok) {
    //   throw new Error(`HTTP error! status: ${response.status}`)
    // }
    
    // const result = await response.json()
    // console.log('Аватар успешно загружен на сервер:', result)

  } catch (error) {
    console.error('Ошибка при загрузке аватара:', error)
  }
}