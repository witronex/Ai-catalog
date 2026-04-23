import { useApp } from '../store/AppContext.jsx'

/** Всплывающие уведомления (toast) */
export default function ToastHost() {
  const { toasts } = useApp()

  if (!toasts.length) return null

  return (
    <div className="toastHost" aria-live="polite">
      {toasts.map((item) => (
        <div key={item.id} className="toastItem">
          {item.message}
        </div>
      ))}
    </div>
  )
}
