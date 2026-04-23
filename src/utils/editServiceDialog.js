/**
 * Общие prompt-диалоги редактирования сервиса (Home и админка).
 * Возвращает обновлённый объект или null при отмене/ошибке.
 */

const VALID_CATEGORIES = ['chat', 'images', 'video', 'code']
const VALID_ACCESS = ['free', 'paid', 'freemium']

export function openEditServiceDialog(service) {
  const name = window.prompt('Название сервиса', service.name)
  if (name === null) return null
  const trimmedName = name.trim()
  if (!trimmedName) {
    window.alert('Название не может быть пустым.')
    return null
  }

  const description = window.prompt('Краткое описание', service.description)
  if (description === null) return null
  const trimmedDesc = description.trim()
  if (!trimmedDesc) {
    window.alert('Описание не может быть пустым.')
    return null
  }

  const categoryRaw = window.prompt(
    'Категория: chat | images | video | code',
    service.category,
  )
  if (categoryRaw === null) return null
  const category = categoryRaw.trim().toLowerCase()
  if (!VALID_CATEGORIES.includes(category)) {
    window.alert('Неверная категория. Используйте: chat, images, video, code.')
    return null
  }

  const accessRaw = window.prompt(
    'Тип доступа: free | paid | freemium',
    service.accessType,
  )
  if (accessRaw === null) return null
  const accessType = accessRaw.trim().toLowerCase()
  if (!VALID_ACCESS.includes(accessType)) {
    window.alert('Неверный тип. Используйте: free, paid, freemium.')
    return null
  }

  const url = window.prompt('Ссылка на сайт (URL)', service.url)
  if (url === null) return null
  const trimmedUrl = url.trim()
  if (!trimmedUrl) {
    window.alert('Ссылка не может быть пустой.')
    return null
  }

  return {
    ...service,
    name: trimmedName,
    description: trimmedDesc,
    category,
    accessType,
    url: trimmedUrl,
  }
}
