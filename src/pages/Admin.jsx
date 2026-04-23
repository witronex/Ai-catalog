import { useMemo, useState } from 'react'
import AdminServiceForm from '../components/AdminServiceForm.jsx'
import LanguageToggle from '../components/LanguageToggle.jsx'
import StarRating from '../components/StarRating.jsx'
import { useApp } from '../store/AppContext.jsx'
import { openEditServiceDialog } from '../utils/editServiceDialog.js'
import { authorLabelForReview } from '../utils/displayName.js'
import { SEED_ADMIN } from '../utils/seedAdmin.js'

/**
 * Админ-панель: вкладки «Сервисы», «Пользователи», «Отзывы».
 */
export default function Admin({ onGoHome }) {
  const {
    t,
    lang,
    services,
    users,
    reviewsByServiceId,
    deleteService,
    updateService,
    deleteUser,
    deleteReview,
    currentUser,
  } = useApp()

  const [tab, setTab] = useState('services')
  const [showAddForm, setShowAddForm] = useState(false)

  const reviewRows = useMemo(() => {
    const rows = []
    for (const serviceId of Object.keys(reviewsByServiceId)) {
      const svc = services.find((s) => s.id === serviceId)
      const serviceName = svc?.name ?? serviceId
      for (const r of reviewsByServiceId[serviceId] ?? []) {
        rows.push({
          ...r,
          serviceId,
          serviceName,
        })
      }
    }
    rows.sort((a, b) => new Date(b.date) - new Date(a.date))
    return rows
  }, [reviewsByServiceId, services])

  function handleEditService(service) {
    const updated = openEditServiceDialog(service)
    if (updated) updateService(updated)
  }

  function handleDeleteService(id) {
    if (!window.confirm(t('admin.confirmDeleteService'))) return
    deleteService(id)
  }

  function handleDeleteUser(userId) {
    if (userId === currentUser?.id) {
      window.alert(t('admin.usersCannotDeleteSelf'))
      return
    }
    if (!window.confirm(t('admin.usersDelete') + '?')) return
    deleteUser(userId)
  }

  function handleDeleteReview(serviceId, reviewId) {
    if (!window.confirm(t('admin.confirmDeleteReview'))) return
    deleteReview(serviceId, reviewId)
  }

  return (
    <div className="page">
      <header className="pageHeader pageHeader--centered">
        <div className="pageHeaderContent pageHeaderContent--full">
          <div className="pageHeaderTopRow">
            <LanguageToggle />
            <button type="button" className="btn btnSecondary" onClick={onGoHome}>
              {t('admin.home')}
            </button>
          </div>
          <h1 className="pageTitle">{t('admin.title')}</h1>
          <p className="pageSubtitle">{t('admin.subtitle')}</p>
        </div>
      </header>

      <div className="adminTabs">
        <button
          type="button"
          className={tab === 'services' ? 'adminTab adminTab--active' : 'adminTab'}
          onClick={() => {
            setTab('services')
            setShowAddForm(false)
          }}
        >
          {t('admin.tabServices')}
        </button>
        <button
          type="button"
          className={tab === 'users' ? 'adminTab adminTab--active' : 'adminTab'}
          onClick={() => {
            setTab('users')
            setShowAddForm(false)
          }}
        >
          {t('admin.tabUsers')}
        </button>
        <button
          type="button"
          className={tab === 'reviews' ? 'adminTab adminTab--active' : 'adminTab'}
          onClick={() => {
            setTab('reviews')
            setShowAddForm(false)
          }}
        >
          {t('admin.tabReviews')}
        </button>
      </div>

      {tab === 'services' ? (
        showAddForm ? (
          <AdminServiceForm
            onCancel={() => setShowAddForm(false)}
            onSuccess={() => setShowAddForm(false)}
          />
        ) : (
          <section className="adminPanel adminPanel--table">
            <div className="adminToolbar">
              <button
                type="button"
                className="btn btnPrimary"
                onClick={() => setShowAddForm(true)}
              >
                {t('admin.addService')}
              </button>
            </div>
            <div className="adminTableWrap">
              <table className="adminTable">
                <thead>
                  <tr>
                    <th>{t('admin.servicesName')}</th>
                    <th>{t('admin.servicesCategory')}</th>
                    <th>{t('admin.servicesActions')}</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((s) => (
                    <tr key={s.id}>
                      <td>{s.name}</td>
                      <td>{t(`category.${s.category}`)}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btnSmall btnGhost"
                          onClick={() => handleEditService(s)}
                        >
                          {t('admin.edit')}
                        </button>
                        <button
                          type="button"
                          className="btn btnSmall btnDanger"
                          onClick={() => handleDeleteService(s.id)}
                        >
                          {t('admin.delete')}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )
      ) : null}

      {tab === 'users' ? (
        <section className="adminPanel adminPanel--table">
          <div className="adminTableWrap">
            <table className="adminTable">
              <thead>
                <tr>
                  <th>{t('admin.usersEmail')}</th>
                  <th>{t('admin.usersRegistered')}</th>
                  <th>{t('admin.servicesActions')}</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>
                      {u.email}
                      {u.role === 'admin' ? ' (admin)' : ''}
                    </td>
                    <td>{new Date(u.createdAt).toLocaleString()}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btnSmall btnDanger"
                        onClick={() => handleDeleteUser(u.id)}
                        disabled={u.id === SEED_ADMIN.id}
                      >
                        {t('admin.usersDelete')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {tab === 'reviews' ? (
        <section className="adminPanel adminPanel--table">
          <div className="adminTableWrap">
            {reviewRows.length === 0 ? (
              <p className="adminReviewsEmpty">{t('admin.reviewsEmpty')}</p>
            ) : (
              <table className="adminTable adminTable--reviews">
                <thead>
                  <tr>
                    <th>{t('admin.reviewsService')}</th>
                    <th>{t('admin.reviewsAuthor')}</th>
                    <th>{t('admin.reviewsRating')}</th>
                    <th>{t('admin.reviewsText')}</th>
                    <th>{t('admin.reviewsDate')}</th>
                    <th>{t('admin.servicesActions')}</th>
                  </tr>
                </thead>
                <tbody>
                  {reviewRows.map((r) => (
                    <tr key={r.id}>
                      <td>{r.serviceName}</td>
                      <td>{authorLabelForReview(r.userId, users)}</td>
                      <td>
                        <StarRating value={r.rating} readOnly />
                      </td>
                      <td className="adminTableCellText">{r.text}</td>
                      <td>
                        {new Date(r.date).toLocaleString(
                          lang === 'en' ? 'en-US' : 'ru-RU',
                        )}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btnSmall btnDanger"
                          onClick={() => handleDeleteReview(r.serviceId, r.id)}
                        >
                          {t('admin.deleteReview')}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      ) : null}
    </div>
  )
}
