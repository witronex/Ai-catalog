import { useEffect, useMemo, useState } from 'react'
import './App.css'
import FallingDots from './components/FallingDots.jsx'
import ToastHost from './components/ToastHost.jsx'
import Home from './pages/Home.jsx'
import Admin from './pages/Admin.jsx'
import Login from './pages/Login.jsx'
import { useApp } from './store/AppContext.jsx'

function AppRoutes() {
  const { services, isAdmin } = useApp()

  const [page, setPage] = useState('home')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedAccessType, setSelectedAccessType] = useState('all')

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const categoryOk =
        selectedCategory === 'all' || service.category === selectedCategory
      const accessOk =
        selectedAccessType === 'all' ||
        service.accessType === selectedAccessType
      return categoryOk && accessOk
    })
  }, [services, selectedCategory, selectedAccessType])

  useEffect(() => {
    if (page === 'admin' && !isAdmin) setPage('home')
  }, [page, isAdmin])

  return (
    <>
      <FallingDots />
      <ToastHost />
      <div className="appShell">
        {page === 'home' ? (
          <Home
            services={filteredServices}
            selectedCategory={selectedCategory}
            selectedAccessType={selectedAccessType}
            onCategoryChange={setSelectedCategory}
            onAccessTypeChange={setSelectedAccessType}
            onOpenAdmin={() => {
              if (isAdmin) setPage('admin')
            }}
            onOpenLogin={() => setPage('login')}
          />
        ) : null}
        {page === 'login' ? (
          <Login onGoHome={() => setPage('home')} />
        ) : null}
        {page === 'admin' && isAdmin ? (
          <Admin onGoHome={() => setPage('home')} />
        ) : null}
      </div>
    </>
  )
}

export default function App() {
  return <AppRoutes />
}
