import { useState } from 'react'
import AiCard from '../components/AiCard'
import FilterPanel from '../components/FilterPanel'

export default function Home({
  services,
  selectedCategory,
  selectedAccessType,
  onCategoryChange,
  onAccessTypeChange,
  onOpenAdmin,
  onDeleteService,
  onEditService,
}) {
  // Режим «Редактировать»: после включения по клику на карточку показываются кнопки
  const [manageCards, setManageCards] = useState(false)
  const [activeCardId, setActiveCardId] = useState(null)

  function toggleManageMode() {
    setManageCards((v) => !v)
    setActiveCardId(null)
  }

  return (
    <div className="page">
      <header className="pageHeader">
        <div className="pageHeaderContent">
          <h1 className="pageTitle">AI Catalog</h1>
          <p className="pageSubtitle">
            Каталог сервисов искусственного интеллекта: чаты, изображения,
            видео, код.
          </p>
        </div>

        <div className="pageHeaderActions">
          <button
            type="button"
            className={
              manageCards ? 'btn btnSecondary btnActive' : 'btn btnSecondary'
            }
            onClick={toggleManageMode}
            title="Включите режим, затем нажмите на карточку"
          >
            {manageCards ? 'Готово' : 'Редактировать'}
          </button>
          <button type="button" className="btn btnSecondary" onClick={onOpenAdmin}>
            Админ
          </button>
        </div>
      </header>

      <FilterPanel
        selectedCategory={selectedCategory}
        selectedAccessType={selectedAccessType}
        onCategoryChange={onCategoryChange}
        onAccessTypeChange={onAccessTypeChange}
      />

      <section className="cardsSection" aria-label="Список сервисов">
        {services.length === 0 ? (
          <p className="emptyState">Ничего не найдено по выбранным фильтрам.</p>
        ) : (
          <div className="cardsGrid">
            {services.map((service) => (
              <AiCard
                key={service.id}
                service={service}
                manageMode={manageCards}
                actionsOpen={activeCardId === service.id}
                onToggleActions={() =>
                  setActiveCardId((prev) =>
                    prev === service.id ? null : service.id,
                  )
                }
                onDelete={onDeleteService}
                onEdit={onEditService}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

