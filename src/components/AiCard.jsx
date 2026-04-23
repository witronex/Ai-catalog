import { useMemo, useState } from 'react'
import { useApp } from '../store/AppContext.jsx'
import { authorLabelForReview } from '../utils/displayName.js'
import { getServiceDescription } from '../utils/serviceText.js'
import StarRating from './StarRating.jsx'

export default function AiCard({ service }) {
  const {
    t,
    lang,
    currentUser,
    users,
    getReviews,
    getAverageRating,
    addReview,
    isFavorite,
    toggleFavorite,
  } = useApp()

  const [reviewText, setReviewText] = useState('')
  const [reviewRating, setReviewRating] = useState(5)

  const categoryLabel = t(`category.${service.category}`)
  const accessLabel = t(`access.${service.accessType}`)

  const reviews = useMemo(() => getReviews(service.id), [getReviews, service.id])
  const avg = getAverageRating(service.id)
  const fav = isFavorite(service.id)
  const descriptionText = getServiceDescription(service, lang)
  const alreadyReviewed = Boolean(
    currentUser && reviews.some((r) => r.userId === currentUser.id),
  )

  function handleSubmitReview(e) {
    e.preventDefault()
    if (!currentUser || !reviewText.trim()) return
    addReview(service.id, { text: reviewText, rating: reviewRating })
    setReviewText('')
    setReviewRating(5)
  }

  return (
    <article className="aiCard">
      <div className="aiCardTop">
        <div className="aiCardTitleRow">
          <h3 className="aiCardTitle">{service.name}</h3>
          {currentUser ? (
            <button
              type="button"
              className={`btn btnIcon favBtn${fav ? ' favBtn--on' : ''}`}
              title={fav ? t('card.unfavorite') : t('card.favorite')}
              onClick={() => toggleFavorite(service.id)}
            >
              {fav ? '★' : '☆'}
            </button>
          ) : null}
        </div>
      </div>

      <div className="aiCardRatingRow">
        <span className="aiCardRatingLabel">{t('card.avgRating')}:</span>
        {avg != null ? (
          <>
            <span className="aiCardRatingStars" aria-hidden>
              ★
            </span>
            <span className="aiCardRatingValue">{avg.toFixed(1)}</span>
          </>
        ) : (
          <span className="aiCardRatingValue">{t('card.noRating')}</span>
        )}
      </div>

      <p className="aiCardDescription">{descriptionText}</p>

      <div className="aiCardBadges">
        <span className="badge">{categoryLabel}</span>
        <span className="badge badgeAccent">{accessLabel}</span>
      </div>

      <div className="aiCardReviews" role="region" aria-label={t('card.reviewsTitle')}>
        <h4 className="aiCardReviewsTitle">{t('card.reviewsTitle')}</h4>
        {reviews.length === 0 ? (
          <p className="aiCardNoReviews">{t('card.noReviews')}</p>
        ) : (
          <ul className="aiCardReviewList">
            {reviews.map((r) => (
              <li key={r.id} className="aiCardReviewItem">
                <div className="aiCardReviewMeta">
                  <StarRating value={r.rating} readOnly />
                  <span className="aiCardReviewAuthor">
                    {authorLabelForReview(r.userId, users)}
                  </span>
                  <span className="aiCardReviewDate">
                    {new Date(r.date).toLocaleDateString(
                      lang === 'en' ? 'en-US' : 'ru-RU',
                    )}
                  </span>
                </div>
                <p className="aiCardReviewText">{r.text}</p>
              </li>
            ))}
          </ul>
        )}

        {currentUser ? (
          alreadyReviewed ? (
            <p className="aiCardReviewDone">{t('card.reviewAlready')}</p>
          ) : (
            <form className="aiCardReviewForm" onSubmit={handleSubmitReview}>
              <label className="formLabel">{t('card.ratingStars')}</label>
              <StarRating value={reviewRating} onChange={setReviewRating} />
              <label className="formLabel" htmlFor={`rev-${service.id}`}>
                {t('card.reviewText')}
              </label>
              <textarea
                id={`rev-${service.id}`}
                className="formTextarea formTextarea--sm"
                rows={2}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder={t('card.reviewText')}
              />
              <button type="submit" className="btn btnSmall btnPrimary">
                {t('card.submitReview')}
              </button>
            </form>
          )
        ) : (
          <p className="aiCardLoginHint">{t('card.loginToReview')}</p>
        )}
      </div>

      <a
        className="btn btnPrimary"
        href={service.url}
        target="_blank"
        rel="noreferrer"
      >
        {t('card.visitSite')}
      </a>
    </article>
  )
}
