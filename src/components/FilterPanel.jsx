import { ACCESS_TYPE_ORDER, CATEGORY_ORDER } from '../data/aiData.js'
import { useApp } from '../store/AppContext.jsx'

export default function FilterPanel({
  selectedCategory,
  selectedAccessType,
  onCategoryChange,
  onAccessTypeChange,
}) {
  const { t } = useApp()

  return (
    <section className="filterPanel" aria-label={t('filters.category')}>
      <div className="filterGroup">
        <label className="filterLabel" htmlFor="categorySelect">
          {t('filters.category')}
        </label>
        <select
          id="categorySelect"
          className="filterSelect"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="all">{t('filters.allCategories')}</option>
          {CATEGORY_ORDER.map((key) => (
            <option key={key} value={key}>
              {t(`category.${key}`)}
            </option>
          ))}
        </select>
      </div>

      <div className="filterGroup">
        <label className="filterLabel" htmlFor="accessTypeSelect">
          {t('filters.access')}
        </label>
        <select
          id="accessTypeSelect"
          className="filterSelect"
          value={selectedAccessType}
          onChange={(e) => onAccessTypeChange(e.target.value)}
        >
          <option value="all">{t('filters.anyAccess')}</option>
          {ACCESS_TYPE_ORDER.map((key) => (
            <option key={key} value={key}>
              {t(`access.${key}`)}
            </option>
          ))}
        </select>
      </div>
    </section>
  )
}
