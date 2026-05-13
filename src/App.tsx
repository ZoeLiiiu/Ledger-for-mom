import { useState, useEffect } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { db } from './db'
import TabBar from './components/TabBar'
import LoadingSpinner from './components/LoadingSpinner'
import RecordPage from './pages/RecordPage'
import StatsPage from './pages/StatsPage'
import CategoryPage from './pages/CategoryPage'

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    db.seedCategories().then(() => setReady(true))
  }, [])

  if (!ready) return <LoadingSpinner />

  return (
    <HashRouter>
      <div className="max-w-md mx-auto min-h-screen bg-gray-50 pb-16">
        <Routes>
          <Route path="/" element={<RecordPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/categories" element={<CategoryPage />} />
        </Routes>
        <TabBar />
      </div>
    </HashRouter>
  )
}
