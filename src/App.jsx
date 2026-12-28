import { RouterProvider, useRouter } from './router'
import HomePage from './pages/HomePage'
import BatikCollectionPage from './pages/BatikCollectionPage'
import TryOnPage from './pages/TryOnPage'
import MotifStoryModal from './components/MotifStoryModal'

function AppContent() {
  const { page, navigate, storyMotifId, openStoryBook, closeStoryBook } = useRouter()

  return (
    <>
      {page === 'batik-collection' ? (
        <BatikCollectionPage />
      ) : page === 'try-on' ? (
        <TryOnPage />
      ) : (
        <HomePage />
      )}
      <MotifStoryModal
        motifId={storyMotifId}
        onClose={closeStoryBook}
        onSelectMotif={(id) => openStoryBook(id)}
        onTryMotif={(tryOnKey) => navigate('/try-on', { batik: tryOnKey })}
      />
    </>
  )
}

function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  )
}

export default App
