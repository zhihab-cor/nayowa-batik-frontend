import { useEffect, useRef, useState } from 'react'

const ScrollReveal = ({ children, delay = 0, threshold = 0.12, style = {}, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin: '60px 0px' }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  return (
    <div
      ref={ref}
      className={`${isVisible ? 'reveal-visible' : 'reveal-hidden'} ${className}`.trim()}
      style={{
        ...style,
        transitionDelay: isVisible ? `${delay}s` : '0s',
      }}
    >
      {children}
    </div>
  )
}

export default ScrollReveal
