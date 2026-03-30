import {
  ACCESS_TYPE_LABELS,
  CATEGORY_LABELS,
} from '../data/aiData.js'

const VALID_CATEGORIES = ['chat', 'images', 'video', 'code']
const VALID_ACCESS = ['free', 'paid', 'freemium']

export default function AiCard({
  service,
  manageMode,
  actionsOpen,
  onToggleActions,
  onDelete,
  onEdit,
}) {
  const categoryLabel =
    CATEGORY_LABELS[service.category] ?? service.category ?? '—'
  const accessLabel =
    ACCESS_TYPE_LABELS[service.accessType] ?? service.accessType ?? '—'

  function handleDelete(e) {
    e.stopPropagation()
    if (!window.confirm(`Удалить «${service.name}» из каталога?`)) return
    onDelete(service.id)
  }

  /** Редактирование через простые prompt — без отдельной страницы. */
  function handleEdit(e) {
    e.stopPropagation()
    const name = window.prompt('Название сервиса', service.name)
    if (name === null) return
    const trimmedName = name.trim()
    if (!trimmedName) {
      window.alert('Название не может быть пустым.')
      return
    }

    const description = window.prompt('Краткое описание', service.description)
    if (description === null) return
    const trimmedDesc = description.trim()
    if (!trimmedDesc) {
      window.alert('Описание не может быть пустым.')
      return
    }

    const categoryRaw = window.prompt(
      'Категория: chat | images | video | code',
      service.category,
    )
    if (categoryRaw === null) return
    const category = categoryRaw.trim().toLowerCase()
    if (!VALID_CATEGORIES.includes(category)) {
      window.alert('Неверная категория. Используйте: chat, images, video, code.')
      return
    }

    const accessRaw = window.prompt(
      'Тип доступа: free | paid | freemium',
      service.accessType,
    )
    if (accessRaw === null) return
    const accessType = accessRaw.trim().toLowerCase()
    if (!VALID_ACCESS.includes(accessType)) {
      window.alert('Неверный тип. Используйте: free, paid, freemium.')
      return
    }

    const url = window.prompt('Ссылка на сайт (URL)', service.url)
    if (url === null) return
    const trimmedUrl = url.trim()
    if (!trimmedUrl) {
      window.alert('Ссылка не может быть пустой.')
      return
    }

    onEdit({
      ...service,
      name: trimmedName,
      description: trimmedDesc,
      category,
      accessType,
      url: trimmedUrl,
    })
  }

  function handleCardClick() {
    if (!manageMode) return
    onToggleActions()
  }

  const showToolbar = manageMode && actionsOpen

  return (
    <article
      className={`aiCard${manageMode ? ' aiCard--manage' : ''}`}
      onClick={handleCardClick}
    >
      <div className="aiCardTop">
        <h3 className="aiCardTitle">{service.name}</h3>
        {showToolbar ? (
          <div className="aiCardToolbar">
            <button
              type="button"
              className="btn btnSmall btnGhost"
              onClick={handleEdit}
            >
              Редактировать
            </button>
            <button
              type="button"
              className="btn btnSmall btnDanger"
              onClick={handleDelete}
            >
              Удалить
            </button>
          </div>
        ) : null}
      </div>

      <p className="aiCardDescription">{service.description}</p>

      <div className="aiCardBadges">
        <span className="badge">{categoryLabel}</span>
        <span className="badge badgeAccent">{accessLabel}</span>
      </div>

      <a
        className="btn btnPrimary"
        href={service.url}
        target="_blank"
        rel="noreferrer"
        onClick={(e) => e.stopPropagation()}
      >
        Перейти на сайт
      </a>
    </article>
  )
}
