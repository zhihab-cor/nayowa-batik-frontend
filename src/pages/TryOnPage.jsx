import { useState, useEffect, useRef, useCallback } from 'react'
import { useRouter } from '../router'
import { TRYON_MOTIFS } from '../data/batikCatalog'
import { useRetainedValue } from '../utils/useMotion'
import { PresenceModal, PresenceSurface } from '../components/MotionUI'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import imgOrnamenGeometrisNayowa from '../assets/figma/403437c3146a2f33.svg'
import imgIndikatorNonaktif from '../assets/figma/24aad097b671e80f.svg'
import imgBatasAreaKamera from '../assets/figma/8f607c606a8be181.svg'
import imgIkonKamera from '../assets/figma/710190ccbd148b9e.svg'
import imgKamera from '../assets/figma/a954b4335078371f.svg'
import imgMotifTerpilih from '../assets/figma/85d624e9e06eadb8.svg'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'
const MAX_SEND_WIDTH = 560
const JPEG_QUALITY = 0.68
const FRAME_PACING_MS = 16
const UI_TELEMETRY_MS = 500
const CONSOLE_LOG_MS = 1000

function canvasToJpegDataUrl(canvas, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Gagal mengompresi frame canvas'))
          return
        }
        const reader = new FileReader()
        reader.onloadend = () => resolve({ dataUrl: reader.result, bytes: blob.size })
        reader.onerror = () => reject(reader.error || new Error('Gagal membaca blob JPEG'))
        reader.readAsDataURL(blob)
      },
      'image/jpeg',
      quality
    )
  })
}

async function drawDataUrlToCanvas(dataUrl, targetCanvas) {
  const b64 = dataUrl.includes(',') ? dataUrl.split(',', 2)[1] : dataUrl
  const binStr = atob(b64)
  const len = binStr.length
  const bytes = new Uint8Array(len)
  for (let i = 0; i < len; i++) {
    bytes[i] = binStr.charCodeAt(i)
  }
  const blob = new Blob([bytes], { type: 'image/jpeg' })
  const ctx = targetCanvas.getContext('2d')
  if (!ctx) return

  if (typeof createImageBitmap === 'function') {
    const bitmap = await createImageBitmap(blob)
    try {
      if (targetCanvas.width !== bitmap.width || targetCanvas.height !== bitmap.height) {
        targetCanvas.width = bitmap.width
        targetCanvas.height = bitmap.height
      }
      ctx.drawImage(bitmap, 0, 0)
    } finally {
      bitmap.close()
    }
    return
  }

  const objUrl = URL.createObjectURL(blob)
  try {
    await new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => {
        if (targetCanvas.width !== img.naturalWidth || targetCanvas.height !== img.naturalHeight) {
          targetCanvas.width = img.naturalWidth
          targetCanvas.height = img.naturalHeight
        }
        ctx.drawImage(img, 0, 0)
        resolve()
      }
      img.onerror = reject
      img.src = objUrl
    })
  } finally {
    URL.revokeObjectURL(objUrl)
  }
}

const TryOnPage = () => {
  const { initialBatik, navigate } = useRouter()
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const resultCanvasRef = useRef(null)
  const streamRef = useRef(null)
  const loopTimerRef = useRef(null)
  const abortRef = useRef(null)
  const inFlightRef = useRef(false)
  const validInitial = TRYON_MOTIFS.some((b) => b.tryOnKey === initialBatik)
    ? initialBatik
    : TRYON_MOTIFS[0].tryOnKey
  const selectedBatikRef = useRef(validInitial)
  const isMountedRef = useRef(true)
  const lastStatusRef = useRef('idle')
  const hasResultRef = useRef(false)
  const lastUiUpdateRef = useRef(0)
  const lastConsoleLogRef = useRef(0)

  const [cameraOn, setCameraOn] = useState(false)
  const [status, setStatus] = useState('idle')
  const [hasResult, setHasResult] = useState(false)
  const [selectedBatik, setSelectedBatik] = useState(validInitial)
  const [latencyMs, setLatencyMs] = useState(null)
  const [modelStatus, setModelStatus] = useState('unknown')
  const [errorMessage, setErrorMessage] = useState(null)
  const [snapshotSrc, setSnapshotSrc] = useState(null)
  const [showSnapshot, setShowSnapshot] = useState(false)
  const [downloaded, setDownloaded] = useState(false)
  const [healthNonce, setHealthNonce] = useState(0)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [])

  useEffect(() => {
    selectedBatikRef.current = selectedBatik
  }, [selectedBatik])

  useEffect(() => {
    if (!showSnapshot) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowSnapshot(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [showSnapshot])

  useEffect(() => {
    let cancelled = false
    let timerId = null
    let tries = 0
    const controller = new AbortController()

    const poll = async () => {
      if (cancelled || tries > 60) return
      tries++
      try {
        const res = await fetch(`${API_URL}/api/health`, { signal: controller.signal })
        const data = await res.json()
        if (cancelled) return
        if (data.status === 'ready') {
          setModelStatus('ready')
          setErrorMessage(null)
          lastStatusRef.current = 'ready'
          setStatus('ready')
        } else if (data.status === 'error') {
          setModelStatus('error')
          setErrorMessage(data.error || 'Model AI gagal dimuat di server backend.')
          lastStatusRef.current = 'error'
          setStatus('error')
        } else {
          setModelStatus('loading')
          setErrorMessage(null)
          lastStatusRef.current = 'loading'
          setStatus('loading')
          timerId = setTimeout(poll, 5000)
        }
      } catch (err) {
        if (cancelled || err?.name === 'AbortError') return
        setModelStatus('error')
        setErrorMessage('Server backend belum merespons di http://localhost:8000. Pastikan backend sudah dijalankan.')
        lastStatusRef.current = 'error'
        setStatus('error')
      }
    }
    poll()

    return () => {
      cancelled = true
      if (timerId) clearTimeout(timerId)
      controller.abort()
    }
  }, [healthNonce])

  const startCamera = useCallback(async () => {
    setErrorMessage(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' },
      })
      if (!isMountedRef.current) {
        stream.getTracks().forEach((t) => t.stop())
        return
      }
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      hasResultRef.current = false
      setHasResult(false)
      setCameraOn(true)
      const nextStatus = modelStatus === 'ready' ? 'processing' : 'loading'
      lastStatusRef.current = nextStatus
      setStatus(nextStatus)
    } catch {
      setErrorMessage('Akses kamera ditolak atau kamera tidak terdeteksi. Periksa izin browser lalu coba lagi.')
      lastStatusRef.current = 'error'
      setStatus('error')
    }
  }, [modelStatus])

  const stopCamera = useCallback(() => {
    if (loopTimerRef.current) {
      clearTimeout(loopTimerRef.current)
      loopTimerRef.current = null
    }
    if (abortRef.current) {
      abortRef.current.abort()
      abortRef.current = null
    }
    inFlightRef.current = false
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
    if (videoRef.current) videoRef.current.srcObject = null
    if (resultCanvasRef.current) {
      const rCtx = resultCanvasRef.current.getContext('2d')
      if (rCtx) {
        rCtx.clearRect(0, 0, resultCanvasRef.current.width, resultCanvasRef.current.height)
      }
    }
    hasResultRef.current = false
    setHasResult(false)
    setCameraOn(false)
    const fallbackStatus = modelStatus === 'ready' ? 'ready' : 'idle'
    lastStatusRef.current = fallbackStatus
    setStatus(fallbackStatus)
    setLatencyMs(null)
  }, [modelStatus])

  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
      if (loopTimerRef.current) clearTimeout(loopTimerRef.current)
      if (abortRef.current) abortRef.current.abort()
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop())
        streamRef.current = null
      }
    }
  }, [])

  // Frame loop zero re-render per frame + anti-pileup
  useEffect(() => {
    if (!cameraOn) return
    let active = true

    const processLoop = async () => {
      if (!active) return

      if (document.hidden) {
        loopTimerRef.current = setTimeout(processLoop, 250)
        return
      }

      if (
        inFlightRef.current ||
        !videoRef.current ||
        !canvasRef.current ||
        videoRef.current.readyState < 2
      ) {
        loopTimerRef.current = setTimeout(processLoop, 50)
        return
      }

      inFlightRef.current = true
      const controller = new AbortController()
      abortRef.current = controller
      const tFrame0 = performance.now()

      try {
        const video = videoRef.current
        const canvas = canvasRef.current
        const srcW = video.videoWidth || 640
        const srcH = video.videoHeight || 480
        const scale = srcW > MAX_SEND_WIDTH ? MAX_SEND_WIDTH / srcW : 1
        const targetW = Math.max(1, Math.round(srcW * scale))
        const targetH = Math.max(1, Math.round(srcH * scale))

        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW
          canvas.height = targetH
        }
        const ctx = canvas.getContext('2d')
        ctx.drawImage(video, 0, 0, targetW, targetH)

        const { dataUrl, bytes } = await canvasToJpegDataUrl(canvas, JPEG_QUALITY)
        if (!active || controller.signal.aborted) return
        const tCap = performance.now()

        const res = await fetch(`${API_URL}/api/process`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: dataUrl, batik: selectedBatikRef.current }),
          signal: controller.signal,
        })
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          throw new Error(err.detail || `HTTP ${res.status}`)
        }
        const data = await res.json()
        if (!active || controller.signal.aborted) return
        const tNet = performance.now()

        if (resultCanvasRef.current) {
          await drawDataUrlToCanvas(data.result, resultCanvasRef.current)
        }
        if (!active || controller.signal.aborted) return
        const tEnd = performance.now()

        if (!hasResultRef.current) {
          hasResultRef.current = true
          setHasResult(true)
        }

        const nextStatus = data.detected ? 'detected' : 'no_person'
        if (lastStatusRef.current !== nextStatus) {
          lastStatusRef.current = nextStatus
          setStatus(nextStatus)
        }

        const capMs = tCap - tFrame0
        const netSrvMs = tNet - tCap
        const srvMs = Number(data.latency_ms) || 0
        const netMs = Math.max(0, netSrvMs - srvMs)
        const renderMs = tEnd - tNet
        const e2eMs = tEnd - tFrame0
        const fps = e2eMs > 0 ? 1000 / e2eMs : 0
        const payloadKB = bytes / 1024

        const now = performance.now()
        if (now - lastUiUpdateRef.current >= UI_TELEMETRY_MS) {
          lastUiUpdateRef.current = now
          setLatencyMs(srvMs)
        }

        if (now - lastConsoleLogRef.current >= CONSOLE_LOG_MS) {
          lastConsoleLogRef.current = now
          console.log(
            `[VTO][FE-PERF] cap=${capMs.toFixed(1)}ms net=${netMs.toFixed(1)}ms srv=${srvMs.toFixed(1)}ms render=${renderMs.toFixed(1)}ms | e2e=${e2eMs.toFixed(1)}ms (${fps.toFixed(1)} FPS) | send=${payloadKB.toFixed(1)}KB (${targetW}x${targetH})`
          )
        }
      } catch (e) {
        if (e?.name !== 'AbortError' && active) {
          console.error('Process error:', e)
          setErrorMessage('Koneksi ke server pemrosesan terputus sementara.')
          if (lastStatusRef.current !== 'error') {
            lastStatusRef.current = 'error'
            setStatus('error')
          }
        }
      } finally {
        inFlightRef.current = false
        if (abortRef.current === controller) {
          abortRef.current = null
        }
        if (active) {
          loopTimerRef.current = setTimeout(processLoop, FRAME_PACING_MS)
        }
      }
    }

    processLoop()
    return () => {
      active = false
      if (loopTimerRef.current) {
        clearTimeout(loopTimerRef.current)
        loopTimerRef.current = null
      }
      if (abortRef.current) {
        abortRef.current.abort()
        abortRef.current = null
      }
      inFlightRef.current = false
    }
  }, [cameraOn])

  const takeSnapshot = () => {
    if (hasResult && resultCanvasRef.current) {
      setSnapshotSrc(resultCanvasRef.current.toDataURL('image/jpeg', 0.92))
      setDownloaded(false)
      setShowSnapshot(true)
    }
  }

  const downloadSnapshot = () => {
    if (!snapshotSrc) return
    const a = document.createElement('a')
    a.href = snapshotSrc
    a.download = `nayowa-batik-${selectedBatik}-${Date.now()}.jpg`
    a.click()
    setDownloaded(true)
    setTimeout(() => setDownloaded(false), 1800)
  }

  const selectedBatikInfo = TRYON_MOTIFS.find((b) => b.tryOnKey === selectedBatik) || TRYON_MOTIFS[0]
  const retainedError = useRetainedValue(errorMessage, 210)
  const retainedSnapshot = useRetainedValue(showSnapshot ? snapshotSrc : null, 210)

  const cameraStatusLabel = !cameraOn
    ? 'Kamera belum aktif'
    : status === 'detected'
      ? 'Tubuh terdeteksi'
      : status === 'no_person'
        ? 'Arahkan tubuh'
        : status === 'error'
          ? 'Perlu perhatian'
          : 'Kamera aktif'

  const cameraDotColor = !cameraOn
    ? null
    : status === 'detected'
      ? '#6BCB77'
      : status === 'error'
        ? '#F07167'
        : '#e6bc65'

  const resultStatusLabel = !cameraOn
    ? 'Menunggu kamera'
    : hasResult
      ? latencyMs
        ? `Aktif · ${latencyMs} ms`
        : 'Aktif'
      : 'Memproses...'

  return (
    <div className="bg-[#fafbf7] flex flex-col items-start min-h-screen w-full text-[#292b24]">
      <Navbar />

      {/* Pengantar virtual try-on */}
      <section className="bg-[#fafbf7] relative w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 w-[150px] h-[144px] sm:w-[224px] sm:h-[215px] pointer-events-none opacity-75 sm:opacity-100 flex items-center justify-center [mask-image:radial-gradient(ellipse_at_top_right,black_45%,transparent_95%)]"
        >
          <div className="-scale-y-100 rotate-180 size-full">
            <img alt="" className="block size-full max-w-none" src={imgOrnamenGeometrisNayowa} />
          </div>
        </div>
        <div className="figma-container figma-px pt-[32px] pb-[36px] md:pt-[40px] md:pb-[44px] flex flex-col gap-[8px] items-start relative z-10">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="font-medium text-[#28604b] text-[14px] leading-[1.5] hover:underline cursor-pointer"
          >
            ← Kembali
          </button>
          <h1 className="font-playfair font-semibold text-[#292b24] text-[38px] sm:text-[52px] lg:text-[64px] leading-[1.12]">
            Coba Batik Papua
          </h1>
          <p className="text-[#6f5d4d] text-[15px] sm:text-[17px] leading-[1.5] max-w-[680px]">
            Pilih motif, lalu nyalakan kamera untuk melihat tampilannya saat kamu pakai.
          </p>
        </div>
      </section>

      {/* Studio batik */}
      <section className="bg-[#e7f1e8] w-full">
        <div className="figma-container figma-px py-[28px] md:py-[36px] flex flex-col gap-[20px]">
          <PresenceSurface open={Boolean(errorMessage)} className="w-full">
            {retainedError && (
              <div
                role="alert"
                className="bg-[#fff5f2] border border-[#d48169] rounded-[14px] px-[16px] py-[12px] flex flex-wrap items-center justify-between gap-3 text-[#292b24]"
              >
                <p className="text-[13px] leading-[1.5]">{retainedError}</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMessage(null)
                      setHealthNonce((n) => n + 1)
                      if (!cameraOn) startCamera()
                    }}
                    className="bg-[#28604b] text-white font-medium text-[12px] px-[12px] py-[6px] rounded-[8px] cursor-pointer"
                  >
                    Coba Lagi
                  </button>
                  <button
                    type="button"
                    onClick={() => setErrorMessage(null)}
                    className="text-[#6f5d4d] text-[12px] px-[8px] py-[6px] cursor-pointer hover:underline"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            )}
          </PresenceSurface>

          {/* Kamera dan hasil berdampingan */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] md:gap-[24px] w-full">
            {/* Panel kamera */}
            <div className="bg-white rounded-[24px] figma-card-shadow pt-[16px] pb-[14px] px-[16px] sm:px-[18px] flex flex-col gap-[12px]">
              <div className="flex items-center justify-between gap-2 w-full">
                <p className="font-medium text-[#203b30] text-[15px] leading-[1.5]">
                  Pratinjau kamera
                </p>
                <div className="flex items-center gap-[7px] py-[4px] shrink-0">
                  {!cameraOn ? (
                    <img alt="" className="size-[7px] shrink-0" src={imgIndikatorNonaktif} />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="size-[7px] rounded-full shrink-0"
                      style={{ backgroundColor: cameraDotColor }}
                    />
                  )}
                  <span className="font-medium text-[#465e50] text-[12px] leading-[1.5] whitespace-nowrap">
                    {cameraStatusLabel}
                  </span>
                </div>
              </div>

              <div className="bg-[#18382d] h-[300px] sm:h-[380px] rounded-[16px] overflow-hidden relative flex flex-col items-center justify-center gap-[12px] px-4 text-center w-full">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className={cameraOn ? 'w-full h-full object-cover [transform:scaleX(-1)]' : 'hidden'}
                />
                <canvas ref={canvasRef} className="hidden" />

                {!cameraOn && (
                  <>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                      <img
                        alt=""
                        className="w-[240px] sm:w-[310px] h-auto max-w-[85%]"
                        src={imgBatasAreaKamera}
                      />
                    </div>
                    <img alt="" className="size-[40px] relative z-10 shrink-0" src={imgIkonKamera} />
                    <p className="font-playfair font-semibold text-[#fff8ea] text-[23px] sm:text-[27px] leading-[1.12] relative z-10">
                      Kamera belum aktif
                    </p>
                    <p className="text-[#dce8dd] text-[13px] sm:text-[14px] leading-[1.5] relative z-10">
                      Nyalakan kamera untuk mulai.
                    </p>
                    <button
                      type="button"
                      onClick={startCamera}
                      disabled={modelStatus === 'error'}
                      className="btn-tactile bg-[#dcede0] hover:bg-[#cfe7d5] disabled:opacity-60 text-[#203b30] rounded-[13px] py-[11px] w-[204px] flex items-center justify-center gap-[8px] font-medium text-[14px] leading-[1.5] cursor-pointer relative z-10"
                    >
                      <img alt="" className="size-[18px] shrink-0" src={imgKamera} />
                      <span>Aktifkan kamera</span>
                    </button>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 w-full min-h-[18px]">
                {!cameraOn ? (
                  <p className="text-[#465e50] text-[12px] leading-[1.5]">
                    Kami baru meminta izin saat kamu klik tombol kamera.
                  </p>
                ) : (
                  <>
                    <p className="text-[#465e50] text-[12px] leading-[1.5]">
                      {modelStatus === 'loading' ? 'Menyiapkan model AR...' : 'Kamera aktif dan terhubung.'}
                    </p>
                    <button
                      type="button"
                      onClick={stopCamera}
                      className="text-[#28604b] hover:underline font-medium text-[12px] leading-[1.5] cursor-pointer shrink-0"
                    >
                      Matikan kamera
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Panel hasil try-on */}
            <div className="bg-white rounded-[24px] figma-card-shadow pt-[16px] pb-[14px] px-[16px] sm:px-[18px] flex flex-col gap-[12px]">
              <div className="flex items-center justify-between h-[26px] gap-2 w-full">
                <p className="font-medium text-[#203b30] text-[15px] leading-[1.5]">
                  Hasil AR
                </p>
                <p className="font-medium text-[#465e50] text-[12px] leading-[1.5] text-right whitespace-nowrap">
                  {resultStatusLabel}
                </p>
              </div>

              <div className="bg-[#18382d] h-[300px] sm:h-[380px] rounded-[16px] overflow-hidden relative flex flex-col items-center justify-center gap-[10px] px-[24px] sm:px-[32px] text-center w-full">
                <canvas
                  ref={resultCanvasRef}
                  className={cameraOn && hasResult ? 'w-full h-full object-contain [transform:scaleX(-1)]' : 'hidden'}
                />
                {!(cameraOn && hasResult) && (
                  <>
                    <p className="font-playfair font-semibold text-[#fff8ea] text-[23px] sm:text-[27px] leading-[1.12] w-full">
                      Hasilnya akan muncul di sini
                    </p>
                    <p className="text-[#dce8dd] text-[13px] sm:text-[14px] leading-[1.5] w-full">
                      Aktifkan kamera untuk melihat motif pilihanmu.
                    </p>
                  </>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 w-full min-h-[18px]">
                <p className="text-[#465e50] text-[12px] leading-[1.5]">
                  Pratinjau motif: {selectedBatikInfo.name}
                </p>
                {cameraOn && hasResult && (
                  <button
                    type="button"
                    onClick={takeSnapshot}
                    className="text-[#28604b] hover:underline font-medium text-[12px] leading-[1.5] cursor-pointer shrink-0"
                  >
                    Simpan foto
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Pemilih motif */}
          <div className="bg-white rounded-[24px] figma-card-shadow p-[16px] sm:p-[20px] flex flex-col gap-[14px] w-full">
            <h2 className="font-playfair font-semibold text-[#203b30] text-[26px] sm:text-[30px] leading-[1.12]">
              Pilih motif
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[12px] w-full">
              {TRYON_MOTIFS.map((motif) => {
                const isSelected = motif.tryOnKey === selectedBatik
                return (
                  <button
                    key={motif.id}
                    type="button"
                    onClick={() => setSelectedBatik(motif.tryOnKey)}
                    aria-pressed={isSelected}
                    className={`min-h-[76px] rounded-[14px] px-[9px] py-[8px] figma-card-shadow-sm flex items-center gap-[10px] text-left cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#ddede0]'
                        : 'bg-[#fafbf7] hover:bg-[#f1f5ee]'
                    }`}
                  >
                    <div className="h-[52px] w-[62px] rounded-[8px] shrink-0 relative overflow-hidden">
                      {motif.isAsmatCrop ? (
                        <img
                          alt={motif.name}
                          className="absolute h-[174.55%] left-[-17.93%] max-w-none top-[-14.73%] w-[134.83%]"
                          src={motif.img}
                        />
                      ) : (
                        <img
                          alt={motif.name}
                          className="absolute inset-0 object-cover size-full"
                          src={motif.img}
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col gap-px leading-[1.5]">
                      <span className="font-medium text-[#292b24] text-[15px] truncate">
                        {motif.name}
                      </span>
                      <span className="text-[#6f5d4d] text-[11px] leading-[1.4]">
                        {motif.tagline}
                      </span>
                    </div>
                    {isSelected && (
                      <img
                        alt="Motif terpilih"
                        className="size-[20px] shrink-0"
                        src={imgMotifTerpilih}
                      />
                    )}
                  </button>
                )
              })}
            </div>

            <p className="font-medium text-[#465e50] text-[12px] leading-[1.5]">
              Motif terpilih: {selectedBatikInfo.name}
            </p>
          </div>
        </div>
      </section>

      {/* Panduan mencoba */}
      <section className="bg-[#fafbf7] w-full">
        <div className="figma-container figma-px py-[40px] md:py-[50px] flex flex-col gap-[18px]">
          <h2 className="font-playfair font-semibold text-[#292b24] text-[30px] md:text-[38px] leading-[1.12]">
            Cara mencoba
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px] w-full">
            <div className="bg-white rounded-[22px] figma-card-shadow px-[16px] py-[14px] flex flex-col gap-[4px]">
              <p className="font-medium text-[#28604b] text-[12px] tracking-[1px] leading-[1.5]">
                {'◇  01'}
              </p>
              <p className="font-medium text-[#292b24] text-[16px] leading-[1.5]">
                Pilih motif
              </p>
              <p className="text-[#6f5d4d] text-[14px] leading-[1.5]">
                Pilih motif batik yang ingin kamu coba.
              </p>
            </div>
            <div className="bg-white rounded-[22px] figma-card-shadow px-[16px] py-[14px] flex flex-col gap-[4px]">
              <p className="font-medium text-[#28604b] text-[12px] tracking-[1px] leading-[1.5]">
                {'◇  02'}
              </p>
              <p className="font-medium text-[#292b24] text-[16px] leading-[1.5]">
                Aktifkan kamera
              </p>
              <p className="text-[#6f5d4d] text-[14px] leading-[1.5]">
                Klik Aktifkan kamera, lalu beri izin akses.
              </p>
            </div>
            <div className="bg-white rounded-[22px] figma-card-shadow px-[16px] py-[14px] flex flex-col gap-[4px]">
              <p className="font-medium text-[#28604b] text-[12px] tracking-[1px] leading-[1.5]">
                {'◇  03'}
              </p>
              <p className="font-medium text-[#292b24] text-[16px] leading-[1.5]">
                Lihat hasilnya
              </p>
              <p className="text-[#6f5d4d] text-[14px] leading-[1.5]">
                Berdiri di depan kamera di tempat yang terang.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer copyrightText="© 2026 Nayowa. Merayakan batik Papua." />

      {/* Snapshot Modal */}
      <PresenceModal
        open={Boolean(showSnapshot && snapshotSrc)}
        onClose={() => setShowSnapshot(false)}
        ariaLabel="Pratinjau foto try-on"
        panelStyle={{
          backgroundColor: '#fafbf7',
          border: '1px solid #d6e1d7',
          borderRadius: '20px',
          maxWidth: '520px',
          width: '100%',
          padding: '20px',
          color: '#292b24',
        }}
      >
        {retainedSnapshot && (
          <div className="flex flex-col gap-[14px]">
            <div className="flex items-center justify-between gap-2">
              <p className="font-playfair font-semibold text-[22px] text-[#292b24]">
                Foto {selectedBatikInfo.name}
              </p>
              <button
                type="button"
                onClick={() => setShowSnapshot(false)}
                className="text-[#6f5d4d] hover:text-[#292b24] text-[14px] font-medium cursor-pointer"
              >
                Tutup
              </button>
            </div>
            <div className="bg-[#18382d] rounded-[14px] overflow-hidden">
              <img
                src={retainedSnapshot}
                alt={`Hasil try-on ${selectedBatikInfo.name}`}
                className="w-full h-auto [transform:scaleX(-1)]"
              />
            </div>
            <div className="flex items-center gap-[12px]">
              <button
                type="button"
                onClick={downloadSnapshot}
                className="flex-1 bg-[#28604b] hover:bg-[#1f4f3d] text-white font-medium text-[14px] py-[11px] rounded-[13px] cursor-pointer"
              >
                {downloaded ? 'Foto Tersimpan' : 'Unduh JPG'}
              </button>
              <button
                type="button"
                onClick={() => setShowSnapshot(false)}
                className="flex-1 border border-[#d6e1d7] bg-white hover:bg-[#f1f5ee] text-[#292b24] font-medium text-[14px] py-[11px] rounded-[13px] cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </PresenceModal>
    </div>
  )
}

export default TryOnPage
