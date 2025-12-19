// src/stores/user.js
import { ref } from 'vue'

export const isLoggedIn = ref(!!localStorage.getItem('rol'))
export const rol = ref(localStorage.getItem('rol') || null)

export function loginUser(userRol) {
  localStorage.setItem('rol', userRol)
  isLoggedIn.value = true
  rol.value = userRol
}

export function logoutUser() {
  localStorage.removeItem('rol')
  isLoggedIn.value = false
  rol.value = null
}
