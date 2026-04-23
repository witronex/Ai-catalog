/**
 * Ключи localStorage для каталога (пользователи, сессия, сервисы, отзывы, избранное, язык).
 */

export const LS_KEYS = {
  lang: 'ai_catalog_lang',
  users: 'ai_catalog_users',
  sessionUserId: 'ai_catalog_session_user_id',
  services: 'ai_catalog_services',
  reviews: 'ai_catalog_reviews',
  favorites: 'ai_catalog_favorites',
}

export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    console.warn('localStorage save failed', key, e)
  }
}
