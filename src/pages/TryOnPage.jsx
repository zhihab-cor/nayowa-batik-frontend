import React, { useState, useEffect, useRef, useCallback } from 'react'
import { NavLink, useRouter } from '../router'

const PF  = { fontFamily: "'Playfair Display', Georgia, serif" }
const INT = { fontFamily: "'Inter', system-ui, sans-serif" }

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'
const SEND_INTERVAL_MS = 500  // kirim frame setiap 500ms

// Daftar motif batik
const BATIK_OPTIONS = [
  { key: 'cendrawasih',  label: 'Cendrawasih',     emoji: '', color: '#C9A227', desc: 'Papua — Cendrawasih 2' },
  { key: 'tifa',         label: 'Tifa & Honai',     emoji: '', color: '#8B5E3C', desc: 'Papua — Tifa Honai' },
  { key: 'asmat',        label: 'Asmat',            emoji: '', color: '#D35400', desc: 'Papua — Motif Asmat' },
  { key: 'komoro',       label: 'Komoro',           emoji: '', color: '#27AE60', desc: 'Papua — Motif Komoro' },
]

// ── Status badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status, detected, latency }) {
  const configs = {
    idle:       { color: '#888',     bg: 'rgba(136,136,136,0.12)', dot: '#888',     text: 'Siap' },
    loading:    { color: '#C9A227',  bg: 'rgba(201,162,39,0.12)',  dot: '#C9A227',  text: 'Memuat model...' },
    processing: { color: '#5B8DB8',  bg: 'rgba(91,141,184,0.12)', dot: '#5B8DB8',  text: 'Memproses...' },
    detected:   { color: '#4CAF50',  bg: 'rgba(76,175,80,0.12)',  dot: '#4CAF50',  text: `Terdeteksi${latency ? ` · ${latency}ms` : ''}` },
    no_person:  { color: '#FF9800',  bg: 'rgba(255,152,0,0.12)',  dot: '#FF9800',  text: 'Cari orang...' },
    error:      { color: '#F44336',  bg: 'rgba(244,67,54,0.12)',  dot: '#F44336',  text: 'Error — cek backend' },
    ready:      { color: '#4CAF50',  bg: 'rgba(76,175,80,0.12)',  dot: '#4CAF50',  text: 'Model siap' },
  }
  const c = configs[status] || configs.idle
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
      backgroundColor: c.bg,
      border: `1px solid ${c.color}33`,
      borderRadius: '9999px',
      padding: '0.3rem 0.85rem',
      ...INT, fontSize: '0.78rem', fontWeight: 600, color: c.color,
    }}>
      <span style={{
        width: 7, height: 7, borderRadius: '50%',
        backgroundColor: c.dot,
        boxShadow: status === 'detected' || status === 'ready'
          ? `0 0 6px ${c.dot}` : 'none',
        animation: status === 'processing' || status === 'loading'
          ? 'pulse-dot 1s ease-in-out infinite' : 'none',
      }} />
      {c.text}
    </div>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────
const TryOnPage = () => {
  const { navigate }         = useRouter()
  const videoRef             = useRef(null)
  const canvasRef            = useRef(null)
  const intervalRef          = useRef(null)
  const streamRef            = useRef(null)

  const [scrolled, setScrolled]         = useState(false)
  const [cameraOn, setCameraOn]         = useState(false)
  const [status, setStatus]             = useState('idle')
  const [resultSrc, setResultSrc]       = useState(null)
  const [selectedBatik, setSelectedBatik] = useState('cendrawasih')
  const [latencyMs, setLatencyMs]       = useState(null)
  const [modelStatus, setModelStatus]   = useState('unknown') // unknown/loading/ready/error
  const [snapshotSrc, setSnapshotSrc]   = useState(null)
  const [showSnapshot, setShowSnapshot] = useState(false)
  const [totalLatency, setTotalLatency] = useState(null)

  // ── Scroll navbar effect ────────────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // ── Poll model status ───────────────────────────────────────────────────────
  useEffect(() => {
    let tries = 0
    const poll = async () => {
      if (tries > 60) return  // stop after 5 min
      tries++
      try {
        const res = await fetch(`${API_URL}/api/health`)
        const data = await res.json()
        if (data.status === 'ready') {
          setModelStatus('ready')
          setStatus('ready')
        } else if (data.status === 'error') {
          setModelStatus('error')
          setStatus('error')
        } else {
          setModelStatus('loading')
          setStatus('loading')
          setTimeout(poll, 5000)
        }
      } catch {
        setModelStatus('error')
        setStatus('error')
      }
    }
    poll()
  }, [])

  // ── Start Camera ────────────────────────────────────────────────────────────
  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' },
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      setCameraOn(true)
      setResultSrc(null)
      setStatus(modelStatus === 'ready' ? 'processing' : 'loading')
    } catch (e) {
      console.error('Kamera error:', e)
      setStatus('error')
    }
  }, [modelStatus])

  // ── Stop Camera ─────────────────────────────────────────────────────────────
  const stopCamera = useCallback(() => {
    clearInterval(intervalRef.current)
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop())
      streamRef.current = null
    }
    if (videoRef.current) videoRef.current.srcObject = null
    setCameraOn(false)
    setResultSrc(null)
    setStatus('idle')
    setLatencyMs(null)
    setTotalLatency(null)
  }, [])

  // ── Cleanup on unmount ──────────────────────────────────────────────────────
  useEffect(() => () => { stopCamera() }, [stopCamera])

  // ── Frame processing loop ───────────────────────────────────────────────────
  useEffect(() => {
    if (!cameraOn) return
    let isMounted = true
    let isProcessing = false

    const processLoop = async () => {
      if (!isMounted) return
      
      // Jika masih proses sebelumnya atau kamera belum siap, tunggu sebentar lalu cek lagi
      if (isProcessing || !videoRef.current || !canvasRef.current || videoRef.current.readyState < 2) {
        setTimeout(processLoop, 50)
        return
      }

      isProcessing = true
      const startTime = Date.now()

      const video  = videoRef.current
      const canvas = canvasRef.current
      
      // Kembalikan ke resolusi asli video agar hasil batik tajam & jernih
      // Backend akan otomatis me-resize hanya untuk keperluan AI, lalu overlay di resolusi asli ini
      canvas.width  = video.videoWidth || 640
      canvas.height = video.videoHeight || 480
      const ctx = canvas.getContext('2d')
      ctx.drawImage(video, 0, 0)
      
      // Kompresi kualitas jpeg ke 0.8
      const base64 = canvas.toDataURL('image/jpeg', 0.8)

      setStatus('processing')
      try {
        const res = await fetch(`${API_URL}/api/process`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: base64, batik: selectedBatik }),
        })
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          throw new Error(err.detail || `HTTP ${res.status}`)
        }
        const data = await res.json()
        if (isMounted) {
          setResultSrc(data.result)
          setLatencyMs(data.latency_ms)
          setStatus(data.detected ? 'detected' : 'no_person')
          setTotalLatency(Date.now() - startTime)
        }
      } catch (e) {
        console.error('Process error:', e)
        if (isMounted) setStatus('error')
      } finally {
        isProcessing = false
        // Jeda kecil (misal 50ms) sebelum memproses frame berikutnya (menghindari spam server)
        if (isMounted) setTimeout(processLoop, 50)
      }
    }

    processLoop()
    return () => { isMounted = false }
  }, [cameraOn, selectedBatik])

  // ── Snapshot ────────────────────────────────────────────────────────────────
  const takeSnapshot = () => {
    if (resultSrc) {
      setSnapshotSrc(resultSrc)
      setShowSnapshot(true)
    }
  }

  const downloadSnapshot = () => {
    if (!snapshotSrc) return
    const a = document.createElement('a')
    a.href = snapshotSrc
    a.download = `batik-tryon-${selectedBatik}-${Date.now()}.jpg`
    a.click()
  }

  const selectedBatikInfo = BATIK_OPTIONS.find(b => b.key === selectedBatik) || BATIK_OPTIONS[0]

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0F0A05', color: '#FFF8F0' }}>

      {/* ── INLINE STYLES ─────────────────────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@400;500;600&display=swap');

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(0.8); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% 0; }
          100% { background-position:  200% 0; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes scanline {
          0%   { top: 0%; }
          100% { top: 100%; }
        }

        .batik-sel-btn:hover { transform: translateY(-3px) !important; }
        .batik-sel-btn.active { box-shadow: 0 0 0 2px var(--accent), 0 8px 24px rgba(201,162,39,0.3) !important; }

        .tryon-video-panel {
          position: relative;
          background: #1A110A;
          border-radius: 1.25rem;
          overflow: hidden;
          border: 1px solid rgba(201,162,39,0.15);
          aspect-ratio: 4/3;
          min-height: 320px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .tryon-result-panel {
          position: relative;
          background: #110D08;
          border-radius: 1.25rem;
          overflow: hidden;
          border: 1px solid rgba(201,162,39,0.15);
          aspect-ratio: 4/3;
          min-height: 320px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .snapshot-overlay {
          position: fixed; inset: 0; z-index: 200;
          background: rgba(0,0,0,0.85);
          display: flex; align-items: center; justify-content: center;
          animation: fadeIn 0.2s ease;
          backdrop-filter: blur(8px);
        }
      `}</style>

      {/* ── NAVBAR ──────────────────────────────────────────────────────────── */}
      <nav style={{
        ...INT,
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        backgroundColor: scrolled ? 'rgba(15,10,5,0.97)' : 'rgba(15,10,5,0.88)',
        backdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid rgba(201,162,39,0.2)' : '1px solid transparent',
        transition: 'all 0.3s ease',
      }}>
        <div style={{
          maxWidth: '1280px', margin: '0 auto', padding: '0 2rem',
          height: '68px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <NavLink to="/" style={{ ...PF, fontSize: '1.5rem', fontWeight: 700, color: '#FFF8F0', textDecoration: 'none' }}>
            Nayowa
          </NavLink>
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <NavLink to="/" style={{ ...INT, fontSize: '0.875rem', color: 'rgba(255,248,240,0.55)', textDecoration: 'none' }}>Home</NavLink>
            <NavLink to="/batik-collection" style={{ ...INT, fontSize: '0.875rem', color: 'rgba(255,248,240,0.55)', textDecoration: 'none' }}>Koleksi</NavLink>
            <span style={{ ...INT, fontSize: '0.875rem', color: '#C9A227', fontWeight: 600 }}>Virtual Try-On</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <StatusBadge status={status} detected={status === 'detected'} latency={latencyMs} />
          </div>
        </div>
      </nav>

      {/* ── HERO HEADER ─────────────────────────────────────────────────────── */}
      <div style={{
        paddingTop: '120px',
        paddingBottom: '2.5rem',
        textAlign: 'center',
        background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,162,39,0.08) 0%, transparent 70%)',
      }}>
        <p style={{ ...INT, fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', color: '#C9A227', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          ✦ Teknologi AI · DensePose · Real-Time ✦
        </p>
        <h1 style={{ ...PF, fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 700, color: '#FFF8F0', lineHeight: 1.15, marginBottom: '1rem' }}>
          Virtual Try-On<br />
          <span style={{ color: '#C9A227' }}>Batik Papua</span>
        </h1>
        <p style={{ ...INT, fontSize: '1rem', color: 'rgba(255,248,240,0.55)', maxWidth: '500px', margin: '0 auto 1.5rem', lineHeight: 1.7 }}>
          Izinkan kamera, pilih motif, dan lihat batik Papua menyesuaikan bentuk tubuhmu secara real-time menggunakan AI.
        </p>
      </div>

      {/* ── MAIN CONTENT ────────────────────────────────────────────────────── */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem 6rem' }}>

        {/* ── TOP ROW: Video + Result ─────────────────────────────────────── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>

          {/* Camera Panel */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <span style={{ ...INT, fontSize: '0.8rem', fontWeight: 600, color: 'rgba(255,248,240,0.45)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                📷 Kamera Langsung
              </span>
            </div>
            <div className="tryon-video-panel">
              {/* Video element */}
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                style={{
                  position: 'absolute', inset: 0,
                  width: '100%', height: '100%',
                  objectFit: 'cover',
                  display: cameraOn ? 'block' : 'none',
                  transform: 'scaleX(-1)', // mirror
                }}
              />
              {/* Hidden canvas for frame capture */}
              <canvas ref={canvasRef} style={{ display: 'none' }} />

              {/* Placeholder when camera off */}
              {!cameraOn && (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <div style={{ fontSize: '3.5rem', marginBottom: '1rem', opacity: 0.4 }}>📷</div>
                  <p style={{ ...INT, fontSize: '0.9rem', color: 'rgba(255,248,240,0.35)' }}>
                    Klik "Mulai Kamera" untuk memulai
                  </p>
                </div>
              )}

              {/* Scanning line animation when active */}
              {cameraOn && (
                <div style={{
                  position: 'absolute', left: 0, right: 0,
                  height: '2px',
                  background: 'linear-gradient(to right, transparent, rgba(201,162,39,0.6), transparent)',
                  animation: 'scanline 3s linear infinite',
                  pointerEvents: 'none',
                }} />
              )}

              {/* Corner brackets */}
              {['top-left','top-right','bottom-left','bottom-right'].map(pos => {
                const [v, h] = pos.split('-')
                return (
                  <div key={pos} style={{
                    position: 'absolute',
                    [v]: '12px', [h]: '12px',
                    width: '20px', height: '20px',
                    borderTop: v === 'top' ? '2px solid rgba(201,162,39,0.5)' : 'none',
                    borderBottom: v === 'bottom' ? '2px solid rgba(201,162,39,0.5)' : 'none',
                    borderLeft: h === 'left' ? '2px solid rgba(201,162,39,0.5)' : 'none',
                    borderRight: h === 'right' ? '2px solid rgba(201,162,39,0.5)' : 'none',
                  }} />
                )
              })}
            </div>
          </div>

          {/* Result Panel */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <span style={{ ...INT, fontSize: '0.8rem', fontWeight: 600, color: 'rgba(255,248,240,0.45)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                🦅 Hasil Try-On
              </span>
              {resultSrc && (
                <button
                  onClick={takeSnapshot}
                  style={{
                    ...INT, fontSize: '0.75rem', fontWeight: 600,
                    padding: '0.3rem 0.85rem', borderRadius: '9999px',
                    backgroundColor: 'rgba(201,162,39,0.15)',
                    border: '1px solid rgba(201,162,39,0.35)',
                    color: '#C9A227', cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(201,162,39,0.25)'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(201,162,39,0.15)'}
                >
                  📸 Snapshot
                </button>
              )}
            </div>
            <div className="tryon-result-panel">
              {resultSrc ? (
                <>
                  <img
                    src={resultSrc}
                    alt="Hasil Try-On"
                    style={{
                      position: 'absolute', inset: 0,
                      width: '100%', height: '100%',
                      objectFit: 'cover',
                      animation: 'fadeIn 0.15s ease',
                      transform: 'scaleX(-1)',
                    }}
                  />
                  {/* Batik label overlay */}
                  <div style={{
                    position: 'absolute', bottom: '12px', left: '12px',
                    backgroundColor: 'rgba(15,10,5,0.75)',
                    backdropFilter: 'blur(8px)',
                    borderRadius: '9999px',
                    padding: '0.3rem 0.85rem',
                    border: '1px solid rgba(201,162,39,0.3)',
                    ...INT, fontSize: '0.75rem', fontWeight: 600,
                    color: '#C9A227',
                  }}>
                    {selectedBatikInfo.emoji} {selectedBatikInfo.label}
                  </div>
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  {status === 'loading' ? (
                    <>
                      <div style={{
                        width: '48px', height: '48px', borderRadius: '50%',
                        border: '3px solid rgba(201,162,39,0.15)',
                        borderTopColor: '#C9A227',
                        margin: '0 auto 1rem',
                        animation: 'spin 1s linear infinite',
                      }} />
                      <p style={{ ...INT, fontSize: '0.85rem', color: 'rgba(255,248,240,0.35)' }}>
                        Memuat model AI...
                      </p>
                    </>
                  ) : (
                    <>
                      <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.3 }}>🦅</div>
                      <p style={{ ...INT, fontSize: '0.85rem', color: 'rgba(255,248,240,0.3)' }}>
                        Hasil batik akan muncul di sini
                      </p>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── CONTROLS ROW ─────────────────────────────────────────────────── */}
        <div style={{
          background: 'rgba(255,248,240,0.03)',
          border: '1px solid rgba(201,162,39,0.1)',
          borderRadius: '1.25rem',
          padding: '1.5rem 2rem',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
          flexWrap: 'wrap',
        }}>
          {/* Camera buttons */}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {!cameraOn ? (
              <button
                id="start-camera-btn"
                onClick={startCamera}
                disabled={modelStatus === 'error'}
                style={{
                  ...INT, fontSize: '0.875rem', fontWeight: 600,
                  padding: '0.75rem 1.75rem', borderRadius: '9999px',
                  backgroundColor: modelStatus === 'error' ? 'rgba(92,61,30,0.3)' : '#C9A227',
                  color: modelStatus === 'error' ? 'rgba(255,248,240,0.4)' : '#2D1A06',
                  border: 'none', cursor: modelStatus === 'error' ? 'not-allowed' : 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow: modelStatus !== 'error' ? '0 4px 20px rgba(201,162,39,0.3)' : 'none',
                }}
                onMouseEnter={e => { if (modelStatus !== 'error') { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(201,162,39,0.4)' } }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = modelStatus !== 'error' ? '0 4px 20px rgba(201,162,39,0.3)' : 'none' }}
              >
                ▶ Mulai Kamera
              </button>
            ) : (
              <button
                id="stop-camera-btn"
                onClick={stopCamera}
                style={{
                  ...INT, fontSize: '0.875rem', fontWeight: 600,
                  padding: '0.75rem 1.75rem', borderRadius: '9999px',
                  backgroundColor: 'transparent',
                  color: '#F44336',
                  border: '1.5px solid rgba(244,67,54,0.5)',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(244,67,54,0.08)' }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent' }}
              >
                ■ Hentikan
              </button>
            )}
            {resultSrc && (
              <button
                id="snapshot-btn"
                onClick={takeSnapshot}
                style={{
                  ...INT, fontSize: '0.875rem', fontWeight: 600,
                  padding: '0.75rem 1.75rem', borderRadius: '9999px',
                  backgroundColor: 'transparent',
                  color: '#FFF8F0',
                  border: '1.5px solid rgba(255,248,240,0.2)',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,248,240,0.5)'; e.currentTarget.style.backgroundColor = 'rgba(255,248,240,0.05)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,248,240,0.2)'; e.currentTarget.style.backgroundColor = 'transparent' }}
              >
                📸 Ambil Foto
              </button>
            )}
          </div>

          {/* Info */}
          <div style={{ ...INT, fontSize: '0.78rem', color: 'rgba(255,248,240,0.35)', textAlign: 'right' }}>
            <div>Diproses secara real-time</div>
            {latencyMs && <div style={{ color: 'rgba(201,162,39,0.7)' }}>Latensi Server: {latencyMs}ms</div>}
            {totalLatency && <div style={{ color: '#F39C12' }}>Latensi Total (E2E): {totalLatency}ms</div>}
          </div>
        </div>

        {/* ── BATIK SELECTOR ───────────────────────────────────────────────── */}
        <div style={{
          background: 'rgba(255,248,240,0.02)',
          border: '1px solid rgba(201,162,39,0.1)',
          borderRadius: '1.25rem',
          padding: '1.5rem 2rem',
          marginBottom: '1.5rem',
        }}>
          <p style={{ ...INT, fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', color: 'rgba(201,162,39,0.7)', textTransform: 'uppercase', marginBottom: '1.2rem' }}>
            Pilih Motif Batik
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {BATIK_OPTIONS.map(b => {
              const isActive = selectedBatik === b.key
              return (
                <button
                  key={b.key}
                  id={`batik-btn-${b.key}`}
                  className={`batik-sel-btn${isActive ? ' active' : ''}`}
                  onClick={() => setSelectedBatik(b.key)}
                  style={{
                    '--accent': b.color,
                    ...INT, fontSize: '0.82rem', fontWeight: isActive ? 600 : 500,
                    padding: '0.6rem 1.2rem',
                    borderRadius: '9999px',
                    border: isActive ? `1.5px solid ${b.color}` : '1.5px solid rgba(255,248,240,0.1)',
                    backgroundColor: isActive ? `${b.color}18` : 'transparent',
                    color: isActive ? b.color : 'rgba(255,248,240,0.55)',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    display: 'flex', alignItems: 'center', gap: '0.4rem',
                  }}
                  onMouseEnter={e => { if (!isActive) { e.currentTarget.style.borderColor = b.color + '88'; e.currentTarget.style.color = b.color } }}
                  onMouseLeave={e => { if (!isActive) { e.currentTarget.style.borderColor = 'rgba(255,248,240,0.1)'; e.currentTarget.style.color = 'rgba(255,248,240,0.55)' } }}
                >
                  <span>{b.emoji}</span>
                  <span>{b.label}</span>
                </button>
              )
            })}
          </div>
          {selectedBatikInfo && (
            <p style={{ ...INT, fontSize: '0.78rem', color: 'rgba(255,248,240,0.3)', marginTop: '0.75rem' }}>
              Dipilih: <span style={{ color: selectedBatikInfo.color }}>{selectedBatikInfo.desc}</span>
            </p>
          )}
        </div>

        {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem',
        }}>
          {[
            {  title: 'Aktifkan Kamera', desc: 'Browser meminta izin kamera. Berdiri sekitar 1-2 meter dari layar.' },
            {  title: 'AI Mendeteksi', desc: 'DensePose memetakan permukaan tubuhmu secara 3D setiap 0.5 detik.' },
            {  title: 'Batik Diterapkan', desc: 'Tekstur batik di-wrap ke area baju dengan lighting & fabric grain realistis.' },
          ].map((step, i) => (
            <div key={i} style={{
              background: 'rgba(255,248,240,0.02)',
              border: '1px solid rgba(201,162,39,0.08)',
              borderRadius: '1rem',
              padding: '1.5rem',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{step.icon}</div>
              <h3 style={{ ...PF, fontSize: '1rem', fontWeight: 700, color: '#FFF8F0', marginBottom: '0.5rem' }}>{step.title}</h3>
              <p style={{ ...INT, fontSize: '0.8rem', color: 'rgba(255,248,240,0.4)', lineHeight: 1.65 }}>{step.desc}</p>
            </div>
          ))}
        </div>

        {/* ── BACK LINK ─────────────────────────────────────────────────────── */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <NavLink
            to="/batik-collection"
            style={{ ...INT, fontSize: '0.875rem', color: 'rgba(255,248,240,0.4)', textDecoration: 'none', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#C9A227'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,248,240,0.4)'}
          >
            ← Kembali ke Koleksi Batik
          </NavLink>
        </div>
      </main>

      {/* ── SNAPSHOT MODAL ──────────────────────────────────────────────────── */}
      {showSnapshot && snapshotSrc && (
        <div className="snapshot-overlay" onClick={() => setShowSnapshot(false)}>
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: '#1A110A',
              borderRadius: '1.25rem',
              border: '1px solid rgba(201,162,39,0.25)',
              padding: '1.5rem',
              maxWidth: '500px',
              width: '%',
              boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span style={{ ...PF, fontSize: '1.1rem', fontWeight: 700, color: '#FFF8F0' }}>Snapshot Try-On</span>
              <button onClick={() => setShowSnapshot(false)} style={{ background: 'none', border: 'none', color: 'rgba(255,248,240,0.5)', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
            </div>
            <img
              src={snapshotSrc}
              alt="Snapshot"
              style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '1rem', transform: 'scaleX(-1)' }}
            />
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                onClick={downloadSnapshot}
                style={{
                  flex: 1, ...INT, fontSize: '0.875rem', fontWeight: 600,
                  padding: '0.75rem', borderRadius: '9999px',
                  backgroundColor: '#C9A227', color: '#2D1A06',
                  border: 'none', cursor: 'pointer',
                }}
              >
                ⬇ Download
              </button>
              <button
                onClick={() => setShowSnapshot(false)}
                style={{
                  flex: 1, ...INT, fontSize: '0.875rem', fontWeight: 600,
                  padding: '0.75rem', borderRadius: '9999px',
                  backgroundColor: 'transparent', color: 'rgba(255,248,240,0.6)',
                  border: '1.5px solid rgba(255,248,240,0.15)', cursor: 'pointer',
                }}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

export default TryOnPage
