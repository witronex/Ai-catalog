import { useMemo, useState } from 'react'
import {
  ACCESS_TYPE_ORDER,
  CATEGORY_ORDER,
} from '../data/aiData.js'
import { useApp } from '../store/AppContext.jsx'

/**
 * Форма добавления сервиса: два обязательных описания (RU и EN).
 */
export default function AdminServiceForm({ onSuccess, onCancel }) {
  const { t, addService } = useApp()
  const categoryOptions = useMemo(() => CATEGORY_ORDER, [])
  const accessOptions = useMemo(() => ACCESS_TYPE_ORDER, [])

  const [name, setName] = useState('')
  const [descriptionRu, setDescriptionRu] = useState('')
  const [descriptionEn, setDescriptionEn] = useState('')
  const [category, setCategory] = useState(CATEGORY_ORDER[0] ?? 'chat')
  const [accessType, setAccessType] = useState(ACCESS_TYPE_ORDER[0] ?? 'free')
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')

  function createId() {
    if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID()
    return String(Date.now())
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const trimmedName = name.trim()
    const ru = descriptionRu.trim()
    const en = descriptionEn.trim()
    const trimmedUrl = url.trim()

    if (!trimmedName) return setError(t('admin.formErrorName'))
    if (!ru || !en) return setError(t('admin.formErrorDescBoth'))
    if (!trimmedUrl) return setError(t('admin.formErrorUrl'))

    const newService = {
      id: createId(),
      name: trimmedName,
      description: ru,
      descriptionEn: en,
      category,
      accessType,
      url: trimmedUrl,
    }

    addService(newService)
    setName('')
    setDescriptionRu('')
    setDescriptionEn('')
    setCategory(CATEGORY_ORDER[0] ?? 'chat')
    setAccessType(ACCESS_TYPE_ORDER[0] ?? 'free')
    setUrl('')
    onSuccess?.()
  }

  return (
    <section className="adminPanel" aria-label={t('admin.formTitle')}>
      <h2 className="adminFormTitle">{t('admin.formTitle')}</h2>
      <form className="adminForm" onSubmit={handleSubmit}>
        <div className="formRow">
          <label className="formLabel" htmlFor="admin-name">
            {t('admin.formName')}
          </label>
          <input
            id="admin-name"
            className="formInput"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('admin.formPlaceholderName')}
            autoComplete="off"
          />
        </div>

        <div className="formRow">
          <label className="formLabel" htmlFor="admin-desc-ru">
            {t('admin.formDescRu')}
          </label>
          <textarea
            id="admin-desc-ru"
            className="formTextarea"
            value={descriptionRu}
            onChange={(e) => setDescriptionRu(e.target.value)}
            placeholder={t('admin.formPlaceholderDesc')}
            rows={3}
          />
        </div>

        <div className="formRow">
          <label className="formLabel" htmlFor="admin-desc-en">
            {t('admin.formDescEn')}
          </label>
          <textarea
            id="admin-desc-en"
            className="formTextarea"
            value={descriptionEn}
            onChange={(e) => setDescriptionEn(e.target.value)}
            placeholder={t('admin.formPlaceholderDesc')}
            rows={3}
          />
        </div>

        <div className="formRow formRowTwoCols">
          <div className="formInline">
            <label className="formLabel" htmlFor="admin-category">
              {t('admin.formCategory')}
            </label>
            <select
              id="admin-category"
              className="formSelect filterSelect"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categoryOptions.map((key) => (
                <option key={key} value={key}>
                  {t(`category.${key}`)}
                </option>
              ))}
            </select>
          </div>

          <div className="formInline">
            <label className="formLabel" htmlFor="admin-access">
              {t('admin.formAccess')}
            </label>
            <select
              id="admin-access"
              className="formSelect filterSelect"
              value={accessType}
              onChange={(e) => setAccessType(e.target.value)}
            >
              {accessOptions.map((key) => (
                <option key={key} value={key}>
                  {t(`access.${key}`)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="formRow">
          <label className="formLabel" htmlFor="admin-url">
            {t('admin.formUrl')}
          </label>
          <input
            id="admin-url"
            className="formInput"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder={t('admin.formPlaceholderUrl')}
            autoComplete="off"
          />
        </div>

        {error ? <p className="formError">{error}</p> : null}

        <div className="formActions formActions--split">
          <button type="button" className="btn btnSecondary" onClick={onCancel}>
            {t('admin.formCancel')}
          </button>
          <button type="submit" className="btn btnPrimary">
            {t('admin.formSubmit')}
          </button>
        </div>
      </form>
    </section>
  )
}
