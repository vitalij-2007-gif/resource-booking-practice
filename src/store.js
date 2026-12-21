import { reactive } from 'vue'
import { resources } from './data/resources.js'

const STORAGE_KEY = 'rb_bookings_v1'
const FAVORITES_KEY = 'rb_favorites_v1'

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

export const store = reactive({
  user: {
    name: 'Алексей Смирнов',
    email: 'alex@example.com',
  },
  loggedIn: true,
  bookings: loadJson(STORAGE_KEY, []),
  favorites: loadJson(FAVORITES_KEY, []),
  resources,
  toast: '',
})

let toastTimer = null

export function showToast(text) {
  store.toast = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    store.toast = ''
  }, 2800)
}

export function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.bookings))
  } catch {
    /* ignore storage errors */
  }
}

export function addBooking(booking) {
  store.bookings.unshift({ ...booking, id: bookingId(), createdAt: Date.now() })
  persist()
}

export function cancelBooking(id) {
  store.bookings = store.bookings.filter((b) => b.id !== id)
  persist()
}

export function bookingId() {
  return 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

export function toggleFavorite(id) {
  if (store.favorites.includes(id)) {
    store.favorites = store.favorites.filter((f) => f !== id)
  } else {
    store.favorites = [...store.favorites, id]
  }
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(store.favorites))
  } catch {
    /* ignore storage errors */
  }
}

export function isFavorite(id) {
  return store.favorites.includes(id)
}

export function getResource(id) {
  return store.resources.find((r) => r.id === id)
}
