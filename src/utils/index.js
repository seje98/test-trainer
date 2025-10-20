export const regExpPhone = /^(\+7)\(\d{3}\)\d{3}-\d{2}-\d{2}$/
export const regExpDate = /^\d{2}\.\d{2}\.\d{4}$/

export const BREAKPOINTS = {
  MOBILE: 640,
  TABLET: 768,
  DESKTOP: 1024
}

export function debounce(func, wait) {
  let timeout
  
  return (...args) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function throttle(func, wait) {
  let isThrottled = false
  let savedArgs = null
  
  return (...args) => {
    if (isThrottled) {
      savedArgs = args
      return
    }
    
    func(...args)
    isThrottled = true
    
    setTimeout(() => {
      isThrottled = false
      if (savedArgs) {
        func(...savedArgs)
        savedArgs = null
      }
    }, wait)
  }
}