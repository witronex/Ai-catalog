import {
  ACCESS_TYPE_LABELS,
  ACCESS_TYPE_ORDER,
  CATEGORY_LABELS,
  CATEGORY_ORDER,
} from '../data/aiData.js'

export default function FilterPanel({
  selectedCategory,
  selectedAccessType,
  onCategoryChange,
  onAccessTypeChange,
}) {
  return (
    <section className="filterPanel" aria-label="Фильтры">
      <div className="filterGroup">
        <label className="filterLabel" htmlFor="categorySelect">
          Категория
        </label>
        <select
          id="categorySelect"
          className="filterSelect"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="all">Все категории</option>
          {CATEGORY_ORDER.map((key) => (
            <option key={key} value={key}>
              {CATEGORY_LABELS[key] ?? key}
            </option>
          ))}
        </select>
      </div>

      <div className="filterGroup">
        <label className="filterLabel" htmlFor="accessTypeSelect">
          Тип доступа
        </label>
        <select
          id="accessTypeSelect"
          className="filterSelect"
          value={selectedAccessType}
          onChange={(e) => onAccessTypeChange(e.target.value)}
        >
          <option value="all">Любой</option>
          {ACCESS_TYPE_ORDER.map((key) => (
            <option key={key} value={key}>
              {ACCESS_TYPE_LABELS[key] ?? key}
            </option>
          ))}
        </select>
      </div>
    </section>
  )
}

