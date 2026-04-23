import { useState } from 'react'
import { useApp } from '../store/AppContext.jsx'
import LanguageToggle from '../components/LanguageToggle.jsx'

export default function Login({ onGoHome }) {
  const { t, register, login } = useApp()
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorKey, setErrorKey] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    setErrorKey(null)
    const res =
      mode === 'register'
        ? register(email, password)
        : login(email, password)
    if (!res.ok) setErrorKey(res.key)
    else onGoHome()
  }

  return (
    <div className="page page--centered">
      <header className="pageHeader pageHeader--centered">
        <div className="pageHeaderContent pageHeaderContent--full">
          <div className="pageHeaderTopRow">
            <LanguageToggle />
          </div>
          <h1 className="pageTitle">{t('login.title')}</h1>
          <p className="pageSubtitle">{t('login.subtitle')}</p>
        </div>
      </header>

      <div className="loginPanel">
        <div className="loginTabs">
          <button
            type="button"
            className={mode === 'login' ? 'loginTab loginTab--active' : 'loginTab'}
            onClick={() => {
              setMode('login')
              setErrorKey(null)
            }}
          >
            {t('login.tabLogin')}
          </button>
          <button
            type="button"
            className={
              mode === 'register' ? 'loginTab loginTab--active' : 'loginTab'
            }
            onClick={() => {
              setMode('register')
              setErrorKey(null)
            }}
          >
            {t('login.tabRegister')}
          </button>
        </div>

        <form className="adminForm" onSubmit={handleSubmit}>
          <div className="formRow">
            <label className="formLabel" htmlFor="login-email">
              {t('login.email')}
            </label>
            <input
              id="login-email"
              type="email"
              className="formInput"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
            />
          </div>
          <div className="formRow">
            <label className="formLabel" htmlFor="login-password">
              {t('login.password')}
            </label>
            <input
              id="login-password"
              type="password"
              className="formInput"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={
                mode === 'register' ? 'new-password' : 'current-password'
              }
            />
          </div>

          {errorKey ? (
            <p className="formError">{t(errorKey)}</p>
          ) : null}

          <div className="formActions formActions--split">
            <button type="button" className="btn btnSecondary" onClick={onGoHome}>
              {t('login.backHome')}
            </button>
            <button type="submit" className="btn btnPrimary">
              {mode === 'register'
                ? t('login.submitRegister')
                : t('login.submitLogin')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
