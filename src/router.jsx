import React, { useState, useEffect, createContext, useContext } from 'react'

// Simple client-side router context
const RouterContext = createContext({
  page: 'home',
  navigate: () => {},
})

export const useRouter = () => useContext(RouterContext)

export const RouterProvider = ({ children }) => {
  const getPage = () => {
    const path = window.location.pathname
    if (path.startsWith('/batik-collection')) return 'batik-collection'
    if (path.startsWith('/try-on')) return 'try-on'
    return 'home'
  }

  const [page, setPage] = useState(getPage)

  useEffect(() => {
    const onPopState = () => setPage(getPage())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = (to) => {
    window.history.pushState({}, '', to)
    if (to.startsWith('/batik-collection')) {
      setPage('batik-collection')
    } else if (to.startsWith('/try-on')) {
      setPage('try-on')
    } else {
      setPage('home')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <RouterContext.Provider value={{ page, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}

// Link component that works like React Router Link
export const NavLink = ({ to, children, style, className, onMouseEnter, onMouseLeave }) => {
  const { navigate } = useRouter()

  const handleClick = (e) => {
    // Handle hash links (e.g. /#culture-hub)
    if (to.includes('#') && !to.startsWith('/batik-collection')) {
      e.preventDefault()
      const hash = to.split('#')[1]
      const el = document.getElementById(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      } else {
        // Navigate home first, then scroll
        navigate('/')
        setTimeout(() => {
          const el2 = document.getElementById(hash)
          if (el2) el2.scrollIntoView({ behavior: 'smooth' })
        }, 300)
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
