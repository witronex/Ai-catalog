import { useMemo, useState } from 'react'
import './App.css'
import initialAiServices from './data/aiData.js'
import FallingDots from './components/FallingDots.jsx'
import Home from './pages/Home.jsx'
import Admin from './pages/Admin.jsx'

function App() {
  // Основной список сервисов: стартовые данные берём из `aiData.js`,
  // а новые сервисы добавляются через `useState`.
  const [services, setServices] = useState(initialAiServices)

  // Простая навигация между страницами без роутера.
  const [page, setPage] = useState('home')

  // Фильтры.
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

  function handleAddService(newService) {
    setServices((prev) => [newService, ...prev])
    setPage('home')
  }

  function handleDeleteService(id) {
    setServices((prev) => prev.filter((s) => s.id !== id))
  }

  function handleEditService(updated) {
    setServices((prev) =>
      prev.map((s) => (s.id === updated.id ? updated : s)),
    )
  }

  return (
    <>
      <FallingDots />
      <div className="appShell">
        {page === 'home' ? (
          <Home
            services={filteredServices}
            selectedCategory={selectedCategory}
            selectedAccessType={selectedAccessType}
            onCategoryChange={setSelectedCategory}
            onAccessTypeChange={setSelectedAccessType}
            onOpenAdmin={() => setPage('admin')}
            onDeleteService={handleDeleteService}
            onEditService={handleEditService}
          />
        ) : (
          <Admin onAdd={handleAddService} onGoHome={() => setPage('home')} />
        )}
      </div>
    </>
  )
}

export default App
