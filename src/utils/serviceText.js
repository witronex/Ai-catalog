/**
 * Описание на карточке с учётом языка интерфейса.
 * Если для выбранного языка текста нет — показываем другой (fallback).
 */
export function getServiceDescription(service, lang) {
  const ru = String(service.description ?? '').trim()
  const en = String(service.descriptionEn ?? '').trim()

  if (lang === 'en') {
    if (en) return en
    if (ru) return ru
    return ''
  }

  // ru (и любой не-en по умолчанию)
  if (ru) return ru
  if (en) return en
  return ''
}
