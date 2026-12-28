import { useState, useEffect, createContext, useContext } from 'react'

const RouterContext = createContext({
  page: 'home',
  initialBatik: 'cendrawasih',
  navigate: () => {},
  storyMotifId: null,
  openStoryBook: () => {},
  closeStoryBook: () => {},
})

// eslint-disable-next-line react-refresh/only-export-components
export const useRouter = () => useContext(RouterContext)

export const RouterProvider = ({ children }) => {
  const getPage = () => {
    const path = window.location.pathname
    if (path.startsWith('/batik-collection')) return 'batik-collection'
    if (path.startsWith('/try-on')) return 'try-on'
    return 'home'
  }

  const getBatikFromQuery = () => {
    const params = new URLSearchParams(window.location.search)
    return params.get('motif') || 'cendrawasih'
  }

  const [page, setPage] = useState(getPage)
  const [initialBatik, setInitialBatik] = useState(getBatikFromQuery)
  const [storyMotifId, setStoryMotifId] = useState(null)

  const openStoryBook = (motifId = 'cendrawasih') => {
    setStoryMotifId(motifId)
  }

  const closeStoryBook = () => {
    setStoryMotifId(null)
  }

  useEffect(() => {
    const onPopState = () => {
      setPage(getPage())
      setInitialBatik(getBatikFromQuery())
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = (to, options = {}) => {
    const motifParam = options.motif || options.batik
    const targetUrl = motifParam && to.startsWith('/try-on')
      ? `/try-on?motif=${encodeURIComponent(motifParam)}`
      : to

    window.history.pushState({}, '', targetUrl)
    if (motifParam) {
      setInitialBatik(motifParam)
    }

    if (to.startsWith('/batik-collection')) {
      setPage('batik-collection')
    } else if (to.startsWith('/try-on')) {
      setPage('try-on')
    } else {
      setPage('home')
    }
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    })
  }

  return (
    <RouterContext.Provider
      value={{
        page,
        initialBatik,
        navigate,
        storyMotifId,
        openStoryBook,
        closeStoryBook,
      }}
    >
      {children}
    </RouterContext.Provider>
  )
}

export const NavLink = ({ to, children, style, className, onClick, onMouseEnter, onMouseLeave }) => {
  const { navigate } = useRouter()

  const handleClick = (e) => {
    if (onClick) onClick(e)
    if (to.includes('#') && !to.startsWith('/batik-collection')) {
      e.preventDefault()
      const hash = to.split('#')[1]
      const el = document.getElementById(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      } else {
        navigate('/')
        setTimeout(() => {
          const el2 = document.getElementById(hash)
          if (el2) el2.scrollIntoView({ behavior: 'smooth' })
        }, 250)
      }
      return
    }
    e.preventDefault()
    navigate(to)
  }

  return (
    <a
      href={to}
      onClick={handleClick}
      style={style}
      className={className}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </a>
  )
}
