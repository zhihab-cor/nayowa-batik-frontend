import React, { useEffect, useRef, useState } from 'react'

const ScrollReveal = ({ children, animation = 'reveal-up', delay = 0, threshold = 0.15, style = {} }) => {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        } else {
          setIsVisible(false)
        }
      },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return (
    <div
      ref={ref}
      className={isVisible ? `animate-${animation}` : 'reveal-hidden'}
      style={{ ...style, animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  )
}

export default ScrollReveal
