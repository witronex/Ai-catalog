import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react'
import initialAiServices from '../data/aiData.js'
import { t as translate } from '../i18n/translations.js'
import { SEED_ADMIN } from '../utils/seedAdmin.js'
import { loadJSON, LS_KEYS, saveJSON } from '../utils/storage.js'

const AppContext = createContext(null)

function ensureAdminInUsers(list) {
  const users = Array.isArray(list) ? [...list] : []
  const hasSeed = users.some(
    (u) => u.id === SEED_ADMIN.id || u.email === SEED_ADMIN.email,
  )
  if (!hasSeed) {
    users.unshift({ ...SEED_ADMIN })
    saveJSON(LS_KEYS.users, users)
  }
  return users
}

function loadServicesOrDefault() {
  const saved = loadJSON(LS_KEYS.services, null)
  if (saved && Array.isArray(saved) && saved.length > 0) return saved
  const copy = [...initialAiServices]
  saveJSON(LS_KEYS.services, copy)
  return copy
}

function loadInitialUsers() {
  const raw = loadJSON(LS_KEYS.users, [])
  return ensureAdminInUsers(raw)
}

function loadSessionUser(users) {
  const id = loadJSON(LS_KEYS.sessionUserId, null)
  if (!id) return null
  return users.find((u) => u.id === id) ?? null
}

function loadLang() {
  const v = loadJSON(LS_KEYS.lang, 'ru')
  return v === 'en' ? 'en' : 'ru'
}

export function AppProvider({ children }) {
  const [lang, setLangState] = useState(loadLang)
  const [users, setUsers] = useState(loadInitialUsers)
  const [services, setServicesState] = useState(loadServicesOrDefault)
  const [reviewsByServiceId, setReviewsByServiceId] = useState(() =>
    loadJSON(LS_KEYS.reviews, {}),
  )
  const [favoritesByUserId, setFavoritesByUserId] = useState(() =>
    loadJSON(LS_KEYS.favorites, {}),
  )
  const [currentUser, setCurrentUser] = useState(() =>
    loadSessionUser(loadInitialUsers()),
  )

  const [toasts, setToasts] = useState([])
  const toastId = useRef(0)

  const setLang = useCallback((next) => {
    const v = next === 'en' ? 'en' : 'ru'
    setLangState(v)
    saveJSON(LS_KEYS.lang, v)
  }, [])

  const t = useCallback(
    (path, vars) => translate(lang, path, vars),
    [lang],
  )

  const showToast = useCallback((message) => {
    const id = ++toastId.current
    setToasts((prev) => [...prev, { id, message }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id))
    }, 3200)
  }, [])

  const persistUsers = useCallback((next) => {
    setUsers(next)
    saveJSON(LS_KEYS.users, next)
  }, [])

  const persistServices = useCallback((next) => {
    setServicesState(next)
    saveJSON(LS_KEYS.services, next)
  }, [])

  const persistReviews = useCallback((next) => {
    setReviewsByServiceId(next)
    saveJSON(LS_KEYS.reviews, next)
  }, [])

  const persistFavorites = useCallback((next) => {
    setFavoritesByUserId(next)
    saveJSON(LS_KEYS.favorites, next)
  }, [])

  const register = useCallback(
    (email, password) => {
      const trimmed = email.trim().toLowerCase()
      if (!trimmed || !password) return { ok: false, key: 'login.errorEmpty' }
      if (users.some((u) => u.email.toLowerCase() === trimmed)) {
        return { ok: false, key: 'login.errorExists' }
      }
      const id =
        globalThis.crypto?.randomUUID?.() ?? `u-${Date.now()}`
      const newUser = {
        id,
        email: trimmed,
        password,
        createdAt: new Date().toISOString(),
        role: 'user',
      }
      const next = [...users, newUser]
      persistUsers(next)
      setCurrentUser(newUser)
      saveJSON(LS_KEYS.sessionUserId, newUser.id)
      return { ok: true }
    },
    [users, persistUsers],
  )

  const login = useCallback(
    (email, password) => {
      const trimmed = email.trim().toLowerCase()
      if (!trimmed || !password) return { ok: false, key: 'login.errorEmpty' }
      const u = users.find(
        (x) => x.email.toLowerCase() === trimmed && x.password === password,
      )
      if (!u) return { ok: false, key: 'login.errorCredentials' }
      setCurrentUser(u)
      saveJSON(LS_KEYS.sessionUserId, u.id)
      return { ok: true }
    },
    [users],
  )

  const logout = useCallback(() => {
    setCurrentUser(null)
    saveJSON(LS_KEYS.sessionUserId, null)
  }, [])

  const deleteUser = useCallback(
    (userId) => {
      if (userId === currentUser?.id) return false
      if (userId === SEED_ADMIN.id) return false
      const next = users.filter((u) => u.id !== userId)
      persistUsers(next)
      const fav = { ...favoritesByUserId }
      delete fav[userId]
      persistFavorites(fav)
      showToast(translate(lang, 'toast.userDeleted'))
      return true
    },
    [
      users,
      persistUsers,
      favoritesByUserId,
      persistFavorites,
      currentUser,
      showToast,
      lang,
    ],
  )

  const addService = useCallback(
    (newService) => {
      persistServices([newService, ...services])
      showToast(translate(lang, 'toast.serviceAdded'))
    },
    [services, persistServices, showToast, lang],
  )

  const deleteService = useCallback(
    (id) => {
      persistServices(services.filter((s) => s.id !== id))
      const rev = { ...reviewsByServiceId }
      delete rev[id]
      persistReviews(rev)
    },
    [services, persistServices, reviewsByServiceId, persistReviews],
  )

  const updateService = useCallback(
    (updated) => {
      persistServices(
        services.map((s) => (s.id === updated.id ? updated : s)),
      )
    },
    [services, persistServices],
  )

  const getReviews = useCallback(
    (serviceId) => reviewsByServiceId[serviceId] ?? [],
    [reviewsByServiceId],
  )

  const getAverageRating = useCallback(
    (serviceId) => {
      const list = reviewsByServiceId[serviceId] ?? []
      if (!list.length) return null
      const sum = list.reduce((a, r) => a + Number(r.rating), 0)
      return Math.round((sum / list.length) * 10) / 10
    },
    [reviewsByServiceId],
  )

  const addReview = useCallback(
    (serviceId, { text, rating }) => {
      if (!currentUser) return
      if (!text || !String(text).trim()) return
      const prev = reviewsByServiceId[serviceId] ?? []
      if (prev.some((r) => r.userId === currentUser.id)) {
        showToast(translate(lang, 'toast.reviewDuplicate'))
        return
      }
      const review = {
        id: globalThis.crypto?.randomUUID?.() ?? `r-${Date.now()}`,
        userId: currentUser.id,
        text: text.trim(),
        rating: Number(rating),
        date: new Date().toISOString(),
      }
      const nextMap = {
        ...reviewsByServiceId,
        [serviceId]: [...prev, review],
      }
      persistReviews(nextMap)
      showToast(translate(lang, 'toast.reviewAdded'))
    },
    [currentUser, reviewsByServiceId, persistReviews, showToast, lang],
  )

  const deleteReview = useCallback(
    (serviceId, reviewId) => {
      const list = reviewsByServiceId[serviceId] ?? []
      const nextList = list.filter((r) => r.id !== reviewId)
      const nextMap = { ...reviewsByServiceId }
      if (nextList.length) nextMap[serviceId] = nextList
      else delete nextMap[serviceId]
      persistReviews(nextMap)
      showToast(translate(lang, 'toast.reviewDeleted'))
    },
    [reviewsByServiceId, persistReviews, showToast, lang],
  )

  const isFavorite = useCallback(
    (serviceId) => {
      if (!currentUser) return false
      const list = favoritesByUserId[currentUser.id] ?? []
      return list.includes(serviceId)
    },
    [currentUser, favoritesByUserId],
  )

  const toggleFavorite = useCallback(
    (serviceId) => {
      if (!currentUser) return
      const uid = currentUser.id
      const list = [...(favoritesByUserId[uid] ?? [])]
      const i = list.indexOf(serviceId)
      if (i >= 0) list.splice(i, 1)
      else list.push(serviceId)
      persistFavorites({ ...favoritesByUserId, [uid]: list })
    },
    [currentUser, favoritesByUserId, persistFavorites],
  )

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t,
      showToast,
      toasts,
      users,
      currentUser,
      isAdmin: currentUser?.role === 'admin',
      register,
      login,
      logout,
      deleteUser,
      services,
      addService,
      deleteService,
      updateService,
      reviewsByServiceId,
      favoritesByUserId,
      getReviews,
      getAverageRating,
      addReview,
      deleteReview,
      isFavorite,
      toggleFavorite,
    }),
    [
      lang,
      setLang,
      t,
      showToast,
      toasts,
      users,
      currentUser,
      register,
      login,
      logout,
      deleteUser,
      services,
      addService,
      deleteService,
      updateService,
      reviewsByServiceId,
      favoritesByUserId,
      getReviews,
      getAverageRating,
      addReview,
      deleteReview,
      isFavorite,
      toggleFavorite,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
