import { useEffect, useRef, useState } from 'react'

/**
 * Manages mount/visible lifecycle for GPU enter/exit transitions without
 * synchronous setState calls inside effects.
 */
export function usePresence(isOpen, exitMs = 200) {
  const [state, setState] = useState(() => ({
    mounted: Boolean(isOpen),
    entered: Boolean(isOpen),
  }))

  useEffect(() => {
    let raf1 = 0
    let raf2 = 0
    let timer = 0

    if (isOpen) {
      raf1 = requestAnimationFrame(() => {
        setState((prev) => (prev.mounted ? prev : { mounted: true, entered: false }))
        raf2 = requestAnimationFrame(() => {
          setState({ mounted: true, entered: true })
        })
      })
    } else {
      raf1 = requestAnimationFrame(() => {
        setState((prev) => (prev.mounted ? { mounted: true, entered: false } : prev))
      })
      timer = window.setTimeout(() => {
        setState({ mounted: false, entered: false })
      }, exitMs)
    }

    return () => {
      cancelAnimationFrame(raf1)
      cancelAnimationFrame(raf2)
      clearTimeout(timer)
    }
  }, [isOpen, exitMs])

  return state
}

/**
 * Retains the last truthy value during exit transitions so closing banners or
 * modals keep their content visible while fading out.
 */
export function useRetainedValue(value, exitMs = 210) {
  const [retained, setRetained] = useState(value)

  useEffect(() => {
    let raf = 0
    let timer = 0

    if (value) {
      raf = requestAnimationFrame(() => setRetained(value))
    } else {
      timer = window.setTimeout(() => setRetained(null), exitMs)
    }

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [value, exitMs])

  return value || retained
}

/**
 * Moves a slider element strictly via GPU transform (translate3d / scaleX) with
 * zero width/height CSS transitions and zero React re-renders on resize.
 */
export function useSlidingIndicator({
  containerRef,
  indicatorRef,
  activeIndex,
  selector = '[data-slide-item]',
  mode = 'box', // 'box' | 'underline'
}) {
  const hasMeasuredRef = useRef(false)

  useEffect(() => {
    const container = containerRef.current
    const indicator = indicatorRef.current
    if (!container || !indicator) return

    const syncPosition = (instant) => {
      const items = container.querySelectorAll(selector)
      const target = items[activeIndex]
      if (!target) {
        indicator.style.opacity = '0'
        return
      }

      const prevTransition = indicator.style.transition
      if (instant || !hasMeasuredRef.current) {
        indicator.style.transition = 'none'
      }

      if (mode === 'underline') {
        const x = target.offsetLeft
        const y = target.offsetTop + target.offsetHeight - 3
        const sx = Math.max(0.01, target.offsetWidth / 100)
        indicator.style.transform = `translate3d(${x}px, ${y}px, 0) scaleX(${sx})`
      } else {
        indicator.style.width = `${target.offsetWidth}px`
        indicator.style.height = `${target.offsetHeight}px`
        indicator.style.transform = `translate3d(${target.offsetLeft}px, ${target.offsetTop}px, 0)`
      }
      indicator.style.opacity = '1'

      if (instant || !hasMeasuredRef.current) {
        void indicator.offsetWidth
        indicator.style.transition = prevTransition
        hasMeasuredRef.current = true
      }
    }

    const raf = requestAnimationFrame(() => syncPosition(false))

    let observer = null
    if (typeof ResizeObserver === 'function') {
      observer = new ResizeObserver(() => syncPosition(true))
      observer.observe(container)
    }
    const onResize = () => syncPosition(true)
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      if (observer) observer.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [containerRef, indicatorRef, activeIndex, selector, mode])
}
