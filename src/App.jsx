import React from 'react'
import { RouterProvider, useRouter } from './router'
import HomePage from './pages/HomePage'
import BatikCollectionPage from './pages/BatikCollectionPage'
import TryOnPage from './pages/TryOnPage'

function AppContent() {
  const { page } = useRouter()
  if (page === 'batik-collection') return <BatikCollectionPage />
  if (page === 'try-on') return <TryOnPage />
  return <HomePage />
}

function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  )
}

export default App
