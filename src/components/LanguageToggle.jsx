import { useApp } from '../store/AppContext.jsx'

/** Переключатель RU / EN в шапке */
export default function LanguageToggle() {
  const { lang, setLang, t } = useApp()

  return (
    <div className="langToggle" role="group" aria-label="Language">
      <button
        type="button"
        className={`langToggleBtn${lang === 'ru' ? ' langToggleBtn--active' : ''}`}
        onClick={() => setLang('ru')}
      >
        {t('lang.ru')}
      </button>
      <button
        type="button"
        className={`langToggleBtn${lang === 'en' ? ' langToggleBtn--active' : ''}`}
        onClick={() => setLang('en')}
      >
        {t('lang.en')}
      </button>
    </div>
  )
}
