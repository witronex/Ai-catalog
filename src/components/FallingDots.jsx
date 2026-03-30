/**
 * Лёгкий фон: падающие точки (CSS-анимация).
 * pointer-events: none — клики проходят сквозь слой.
 */
export default function FallingDots() {
  const count = 18
  const dots = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(i * 17 + 5) % 92}%`,
    delay: `${((i * 0.55) % 10).toFixed(2)}s`,
    duration: 14 + (i % 6),
    size: 4 + (i % 3),
  }))

  return (
    <div className="fallingDots" aria-hidden>
      {dots.map((d) => (
        <span
          key={d.id}
          className="fallingDot"
          style={{
            left: d.left,
            '--fall-duration': `${d.duration}s`,
            '--fall-delay': d.delay,
            width: d.size,
            height: d.size,
          }}
        />
      ))}
    </div>
  )
}
