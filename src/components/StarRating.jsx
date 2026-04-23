/**
 * Звёзды: режим input (выбор 1–5) или только отображение.
 */
export default function StarRating({
  value,
  onChange,
  readOnly = false,
  name = 'rating',
}) {
  const stars = [1, 2, 3, 4, 5]

  if (readOnly) {
    const v = Math.round(Number(value ?? 0))
    return (
      <span className="starRating starRating--readonly" aria-label={`${value} of 5`}>
        {stars.map((n) => (
          <span key={n} className={n <= v ? 'star star--on' : 'star'}>
            ★
          </span>
        ))}
      </span>
    )
  }

  const vInput = Number(value ?? 0)
  return (
    <div className="starRating starRating--input" role="radiogroup" aria-label={name}>
      {stars.map((n) => (
        <button
          key={n}
          type="button"
          className={`star starBtn${n <= vInput ? ' star--on' : ''}`}
          onClick={() => onChange?.(n)}
          aria-checked={vInput === n}
          role="radio"
        >
          ★
        </button>
      ))}
    </div>
  )
}
