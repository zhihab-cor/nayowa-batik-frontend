import { useEffect, useState } from 'react'
import { usePresence } from '../utils/useMotion'

/**
 * Animated mount/unmount surface using GPU transform + opacity only
 * (expressive 340ms decelerated enter, brisk 190ms exit).
 */
export const PresenceSurface = ({
  open,
  exitMs = 200,
  yOffset = 10,
  scaleFrom = 0.97,
  className = '',
  style = {},
  children,
  ...rest
}) => {
  const { mounted, entered } = usePresence(open, exitMs)
  if (!mounted) return null

  return (
    <div
      {...rest}
      className={className}
      style={{
        ...style,
        opacity: entered ? 1 : 0,
        transform: entered
          ? 'translate3d(0, 0, 0) scale(1)'
          : `translate3d(0, ${yOffset}px, 0) scale(${scaleFrom})`,
        transition: entered
          ? 'opacity 340ms var(--ease-enter), transform 360ms var(--ease-enter)'
          : `opacity ${exitMs}ms var(--ease-exit), transform ${exitMs}ms var(--ease-exit)`,
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  )
}

/**
 * Modal backdrop + panel with smooth decelerated enter (340ms) and snappy exit (195ms).
 */
export const PresenceModal = ({
  open,
  exitMs = 200,
  onClose,
  ariaLabelledBy,
  panelStyle = {},
  overlayClassName = 'snapshot-overlay',
  children,
}) => {
  const { mounted, entered } = usePresence(open, exitMs)
  if (!mounted) return null

  return (
    <div
      className={overlayClassName}
      role="dialog"
      aria-modal="true"
      aria-labelledby={ariaLabelledBy}
      onClick={onClose}
      style={{
        opacity: entered ? 1 : 0,
        transition: entered
          ? 'opacity 300ms var(--ease-enter)'
          : `opacity ${exitMs}ms var(--ease-exit)`,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          ...panelStyle,
          opacity: entered ? 1 : 0,
          transform: entered
            ? 'translate3d(0, 0, 0) scale(1)'
            : 'translate3d(0, 12px, 0) scale(0.97)',
          transition: entered
            ? 'opacity 340ms var(--ease-enter), transform 360ms var(--ease-enter)'
            : `opacity ${exitMs}ms var(--ease-exit), transform ${exitMs}ms var(--ease-exit)`,
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </div>
    </div>
  )
}

/**
 * Overlapping photographic cross-fade so motif texture changes dissolve smoothly
 * without dark flashes or container layout shifts.
 */
export const CrossFadeImage = ({ src, alt, style = {}, className = '' }) => {
  const [layers, setLayers] = useState(() => ({ base: src, next: null }))

  useEffect(() => {
    let raf = 0
    let timer = 0

    raf = requestAnimationFrame(() => {
      setLayers((prev) => {
        if (prev.base === src && !prev.next) return prev
        return { base: prev.next || prev.base, next: src }
      })
      timer = window.setTimeout(() => {
        setLayers({ base: src, next: null })
      }, 380)
    })

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [src])

  return (
    <>
      <img
        src={layers.base}
        alt={layers.next ? '' : alt}
        aria-hidden={Boolean(layers.next)}
        className={className}
        style={{
          ...style,
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 1,
        }}
      />
      {layers.next && (
        <img
          key={layers.next}
          src={layers.next}
          alt={alt}
          className={`${className} crossfade-enter`.trim()}
          style={{
            ...style,
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 2,
          }}
        />
      )}
    </>
  )
}
