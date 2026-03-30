import { useMemo, useState } from 'react'
import {
  ACCESS_TYPE_LABELS,
  ACCESS_TYPE_ORDER,
  CATEGORY_LABELS,
  CATEGORY_ORDER,
} from '../data/aiData.js'

export default function Admin({ onAdd, onGoHome }) {
  const categoryOptions = useMemo(() => CATEGORY_ORDER, [])
  const accessOptions = useMemo(() => ACCESS_TYPE_ORDER, [])

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState(CATEGORY_ORDER[0] ?? 'chat')
  const [accessType, setAccessType] = useState(ACCESS_TYPE_ORDER[0] ?? 'free')
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')

  function createId() {
    // crypto.randomUUID() поддерживается не везде, поэтому делаем безопасный fallback.
    if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID()
    return String(Date.now())
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const trimmedName = name.trim()
    const trimmedDesc = description.trim()
    const trimmedUrl = url.trim()

    if (!trimmedName) return setError('Введите название сервиса.')
    if (!trimmedDesc) return setError('Введите краткое описание.')
    if (!trimmedUrl) return setError('Введите ссылку на сайт.')

    const newService = {
      id: createId(),
      name: trimmedName,
      description: trimmedDesc,
      category,
      accessType,
      url: trimmedUrl,
    }

    onAdd(newService)

    // Сбрасываем форму после успешного добавления
    setName('')
    setDescription('')
    setCategory(CATEGORY_ORDER[0] ?? 'chat')
    setAccessType(ACCESS_TYPE_ORDER[0] ?? 'free')
    setUrl('')
  }

  return (
    <div className="page">
      <header className="pageHeader">
        <div>
          <h1 className="pageTitle">Админ: добавление сервиса</h1>
          <p className="pageSubtitle">
            Добавьте новый ИИ-сервис в локальную базу данных (через `useState`).
          </p>
        </div>

        <button type="button" className="btn btnSecondary" onClick={onGoHome}>
          На главную
        </button>
      </header>

      <section className="adminPanel" aria-label="Форма добавления сервиса">
        <form className="adminForm" onSubmit={handleSubmit}>
          <div className="formRow">
            <label className="formLabel" htmlFor="name">
              Название
            </label>
            <input
              id="name"
              className="formInput"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например: ChatGPT"
              autoComplete="off"
            />
          </div>

          <div className="formRow">
            <label className="formLabel" htmlFor="description">
              Краткое описание
            </label>
            <textarea
              id="description"
              className="formTextarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Опишите, что делает сервис..."
              rows={4}
            />
          </div>

          <div className="formRow formRowTwoCols">
            <div className="formInline">
              <label className="formLabel" htmlFor="category">
                Категория
              </label>
              <select
                id="category"
                className="formSelect"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categoryOptions.map((key) => (
                  <option key={key} value={key}>
                    {CATEGORY_LABELS[key] ?? key}
                  </option>
                ))}
              </select>
            </div>

            <div className="formInline">
              <label className="formLabel" htmlFor="accessType">
                Тип доступа
              </label>
              <select
                id="accessType"
                className="formSelect"
                value={accessType}
                onChange={(e) => setAccessType(e.target.value)}
              >
                {accessOptions.map((key) => (
                  <option key={key} value={key}>
                    {ACCESS_TYPE_LABELS[key] ?? key}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="formRow">
            <label className="formLabel" htmlFor="url">
              Ссылка на сайт
            </label>
            <input
              id="url"
              className="formInput"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              autoComplete="off"
            />
          </div>

          {error ? <p className="formError">{error}</p> : null}

          <div className="formActions">
            <button type="submit" className="btn btnPrimary">
              Добавить сервис
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

