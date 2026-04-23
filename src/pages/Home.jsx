import { useMemo, useState } from 'react'
import AiCard from '../components/AiCard'
import FilterPanel from '../components/FilterPanel'
import LanguageToggle from '../components/LanguageToggle.jsx'
import { useApp } from '../store/AppContext.jsx'

export default function Home({
  services: filteredFromParent,
  selectedCategory,
  selectedAccessType,
  onCategoryChange,
  onAccessTypeChange,
  onOpenAdmin,
  onOpenLogin,
}) {
  const { t, currentUser, isAdmin, logout, getAverageRating, favoritesByUserId } =
    useApp()

  const [sortBy, setSortBy] = useState('default')
  const [favoritesOnly, setFavoritesOnly] = useState(false)

  const displayedServices = useMemo(() => {
    let list = [...filteredFromParent]

    if (favoritesOnly && currentUser) {
      const favs = favoritesByUserId[currentUser.id] ?? []
      list = list.filter((s) => favs.includes(s.id))
    }

    if (sortBy === 'ratingDesc') {
      list.sort(
        (a, b) =>
          (getAverageRating(b.id) ?? -1) - (getAverageRating(a.id) ?? -1),
      )
    } else if (sortBy === 'ratingAsc') {
      list.sort(
        (a, b) =>
          (getAverageRating(a.id) ?? 999) - (getAverageRating(b.id) ?? 999),
      )
    } else if (sortBy === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))
    }

    return list
  }, [
    filteredFromParent,
    sortBy,
    favoritesOnly,
    currentUser,
    favoritesByUserId,
    getAverageRating,
  ])

  return (
    <div className="page">
      <header className="pageHeader pageHeader--centered">
        <div className="pageHeaderContent pageHeaderContent--full">
          <div className="pageHeaderTopRow">
            <LanguageToggle />
            {currentUser ? (
              <>
                {isAdmin ? (
                  <button
                    type="button"
                    className="btn btnSecondary"
                    onClick={onOpenAdmin}
                  >
                    {t('home.admin')}
                  </button>
                ) : null}
                <button type="button" className="btn btnSecondary" onClick={logout}>
                  {t('home.logout')}
                </button>
              </>
            ) : (
              <button type="button" className="btn btnSecondary" onClick={onOpenLogin}>
                {t('home.login')}
              </button>
            )}
          </div>

          <h1 className="pageTitle">{t('home.title')}</h1>
          <p className="pageSubtitle">{t('home.subtitle')}</p>
        </div>
      </header>

      <div className="homeToolbar">
        <div className="homeToolbarRow">
          <label className="filterLabel homeSortLabel" htmlFor="sortSelect">
            {t('home.sortLabel')}
          </label>
          <select
            id="sortSelect"
            className="filterSelect filterSelect--narrow"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">{t('sort.default')}</option>
            <option value="ratingDesc">{t('sort.ratingDesc')}</option>
            <option value="ratingAsc">{t('sort.ratingAsc')}</option>
            <option value="name">{t('sort.name')}</option>
          </select>
        </div>
        {currentUser ? (
          <label className="homeFavOnly">
            <input
              type="checkbox"
              checked={favoritesOnly}
              onChange={(e) => setFavoritesOnly(e.target.checked)}
            />
            <span>{t('home.favoritesOnly')}</span>
          </label>
        ) : null}
      </div>

      <FilterPanel
        selectedCategory={selectedCategory}
        selectedAccessType={selectedAccessType}
        onCategoryChange={onCategoryChange}
        onAccessTypeChange={onAccessTypeChange}
      />

      <section className="cardsSection" aria-label={t('home.title')}>
        {displayedServices.length === 0 ? (
          <p className="emptyState">{t('empty.noResults')}</p>
        ) : (
          <div className="cardsGrid">
            {displayedServices.map((service) => (
              <AiCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
