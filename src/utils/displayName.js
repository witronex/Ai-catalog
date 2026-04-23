/**
 * Для отзыва: показываем часть email до «@» (admin@site.com → admin).
 */
export function authorLabelForReview(userId, users) {
  const email = users?.find((u) => u.id === userId)?.email
  if (!email || typeof email !== 'string') return '—'
  const i = email.indexOf('@')
  if (i <= 0) return email
  return email.slice(0, i)
}
