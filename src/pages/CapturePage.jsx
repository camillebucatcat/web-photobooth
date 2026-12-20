import { useCallback, useEffect, useRef, useState } from 'react'
import CameraPreview from '../components/CameraPreview.jsx'
import CaptureControls from '../components/CaptureControls.jsx'
import CapturedPhotoStrip from '../components/CapturedPhotoStrip.jsx'
import { STRIP_PHOTO_SLOTS, STRIP_SIZE } from '../utils/stripDesigns.js'
import {
  playCameraShutter,
  playCountdownBeep,
  unlockAudio,
} from '../utils/soundEffects.js'
import { applyPhotoFilter } from '../utils/applyPhotoFilter.js'

const COUNTDOWN_SECONDS = 5
const PHOTO_COUNT = 4
const FLASH_DURATION_MS = 400
const COMPLETION_DELAY_MS = 450

const photoFilters = {
  none: 'none',
  'black-and-white': 'grayscale(1)',
  sepia: 'sepia(1)',
}

function getCameraUnavailableMessage() {
  const isLocalhost =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1' ||
    window.location.hostname === '[::1]'

  if (!window.isSecureContext && !isLocalhost) {
    return 'Camera access requires HTTPS on mobile devices. Open this site using a trusted HTTPS connection, then allow camera access.'
  }

  return 'Camera access is not supported in this browser. Try a current version of Safari on iOS or Chrome on Android.'
}

function getCameraErrorMessage(error) {
  switch (error?.name) {
    case 'NotAllowedError':
    case 'PermissionDeniedError':
      return 'Camera access was denied. Allow camera access and try again.'
    case 'NotFoundError':
    case 'DevicesNotFoundError':
      return 'No camera was found on this device.'
    case 'NotReadableError':
    case 'TrackStartError':
      return 'The camera is already in use by another application.'
    case 'OverconstrainedError':
    case 'ConstraintNotSatisfiedError':
      return 'The selected camera is unavailable on this device.'
    case 'SecurityError':
      return 'Camera access requires HTTPS on mobile devices. Open this site using a trusted HTTPS connection.'
    default:
      return 'Unable to access the camera. Check the camera and browser permissions.'
  }
}

function loadImage(source, errorMessage) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error(errorMessage))
    image.src = source
  })
}

function drawImageCover(context, image, slot) {
  const scale = Math.max(slot.width / image.width, slot.height / image.height)
  const sourceWidth = slot.width / scale
  const sourceHeight = slot.height / scale
  const sourceX = (image.width - sourceWidth) / 2
  const sourceY = (image.height - sourceHeight) / 2

  context.drawImage(
    image,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    slot.left,
    slot.top,
    slot.width,
    slot.height,
  )
}

function CapturePage({ filter, stripDesign, onBack }) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const photosRef = useRef([])
  const countdownDeadlineRef = useRef(0)
  const nextShotTimeoutRef = useRef(null)
  const flashTimeoutRef = useRef(null)
  const completionTimeoutRef = useRef(null)
  const [cameraStatus, setCameraStatus] = useState('loading')
  const [facingMode, setFacingMode] = useState('user')
  const [cameraError, setCameraError] = useState('')
  const [captureError, setCaptureError] = useState('')
  const [downloadError, setDownloadError] = useState('')
  const [countdown, setCountdown] = useState(null)
  const [flashVisible, setFlashVisible] = useState(false)
  const [photos, setPhotos] = useState([])
  const [sessionActive, setSessionActive] = useState(false)
  const [completed, setCompleted] = useState(false)

  const startNextShot = useCallback(() => {
    countdownDeadlineRef.current = Date.now() + COUNTDOWN_SECONDS * 1000
    setCountdown(COUNTDOWN_SECONDS)
  }, [])

  const capturePhoto = useCallback(() => {
    const video = videoRef.current
    if (!video || video.videoWidth === 0 || video.videoHeight === 0) {
      setCaptureError('The camera is not ready. Please try again.')
      setSessionActive(false)
      return
    }

    try {
      const canvas = document.createElement('canvas')
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const context = canvas.getContext('2d')

      if (!context) {
        setCaptureError('Unable to capture a photo. Please try again.')
        setSessionActive(false)
        return
      }

      context.drawImage(video, 0, 0, canvas.width, canvas.height)
      applyPhotoFilter(context, canvas.width, canvas.height, filter)

      const nextPhotos = [
        ...photosRef.current,
        canvas.toDataURL('image/jpeg', 0.92),
      ]
      playCameraShutter()
      photosRef.current = nextPhotos
      setPhotos(nextPhotos)
      setFlashVisible(true)
      window.clearTimeout(flashTimeoutRef.current)
      flashTimeoutRef.current = window.setTimeout(() => {
        setFlashVisible(false)
        flashTimeoutRef.current = null
      }, FLASH_DURATION_MS)

      if (nextPhotos.length === PHOTO_COUNT) {
        completionTimeoutRef.current = window.setTimeout(() => {
          setCompleted(true)
          setSessionActive(false)
          completionTimeoutRef.current = null
        }, COMPLETION_DELAY_MS)
        return
      }

      nextShotTimeoutRef.current = window.setTimeout(startNextShot, 750)
    } catch (error) {
      setCaptureError('Unable to capture a photo. Please try again.')
      setSessionActive(false)
      console.error('Photo capture failed:', error)
    }
  }, [filter, startNextShot])

  useEffect(() => {
    let isMounted = true

    async function requestCamera() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setCameraError(getCameraUnavailableMessage())
        setCameraStatus('error')
        return
      }

      let stream
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: facingMode } },
          audio: false,
        })

        if (!isMounted) {
          stream.getTracks().forEach((track) => track.stop())
          return
        }

        streamRef.current = stream
        const video = videoRef.current
        if (!video) {
          throw new Error('The camera preview is unavailable.')
        }

        video.srcObject = stream
        await video.play()
        if (isMounted) setCameraStatus('ready')
      } catch (error) {
        stream?.getTracks().forEach((track) => track.stop())
        streamRef.current = null
        if (videoRef.current) videoRef.current.srcObject = null
        if (isMounted) {
          setCameraError(getCameraErrorMessage(error))
          setCameraStatus('error')
        }
      }
    }

    const requestId = window.setTimeout(() => {
      if (isMounted) void requestCamera()
    }, 0)

    return () => {
      isMounted = false
      window.clearTimeout(requestId)
      window.clearTimeout(nextShotTimeoutRef.current)
      window.clearTimeout(flashTimeoutRef.current)
      window.clearTimeout(completionTimeoutRef.current)
      streamRef.current?.getTracks().forEach((track) => track.stop())
      streamRef.current = null
      if (videoRef.current) videoRef.current.srcObject = null
    }
  }, [facingMode])

  useEffect(() => {
    if (countdown === null) return undefined

    const timerId = window.setInterval(() => {
      const secondsLeft = Math.ceil(
        (countdownDeadlineRef.current - Date.now()) / 1000,
      )

      if (secondsLeft <= 0) {
        window.clearInterval(timerId)
        setCountdown(null)
        capturePhoto()
      } else {
        setCountdown(secondsLeft)
      }
    }, 50)

    return () => window.clearInterval(timerId)
  }, [countdown, capturePhoto])

  useEffect(() => {
    if (countdown !== null) playCountdownBeep()
  }, [countdown])

  function startSession() {
    if (cameraStatus !== 'ready' || sessionActive) return

    unlockAudio()
    window.clearTimeout(nextShotTimeoutRef.current)
    window.clearTimeout(flashTimeoutRef.current)
    window.clearTimeout(completionTimeoutRef.current)
    photosRef.current = []
    setPhotos([])
    setCaptureError('')
    setDownloadError('')
    setFlashVisible(false)
    setCompleted(false)
    setSessionActive(true)
    startNextShot()
  }

  function retakePhotos() {
    window.clearTimeout(nextShotTimeoutRef.current)
    window.clearTimeout(flashTimeoutRef.current)
    window.clearTimeout(completionTimeoutRef.current)
    photosRef.current = []
    setPhotos([])
    setCaptureError('')
    setDownloadError('')
    setFlashVisible(false)
    setCompleted(false)
    setSessionActive(false)
    setCountdown(null)
  }

  function switchCamera() {
    if (cameraStatus !== 'ready' || sessionActive) return

    setCameraError('')
    setCameraStatus('loading')
    setFacingMode((currentFacingMode) =>
      currentFacingMode === 'user' ? 'environment' : 'user',
    )
  }

  async function downloadPhotoStrip() {
    setDownloadError('')

    try {
      const [images, designImage] = await Promise.all([
        Promise.all(
          photos.map((source) =>
            loadImage(source, 'A captured photo could not be loaded.'),
          ),
        ),
        loadImage(stripDesign.image, 'The selected strip design could not be loaded.'),
      ])
      const canvas = document.createElement('canvas')
      canvas.width = STRIP_SIZE.width
      canvas.height = STRIP_SIZE.height
      const context = canvas.getContext('2d')

      if (!context) {
        throw new Error('The photo strip could not be prepared.')
      }

      images.forEach((image, index) => {
        drawImageCover(context, image, STRIP_PHOTO_SLOTS[index])
      })
      context.drawImage(
        designImage,
        0,
        0,
        STRIP_SIZE.width,
        STRIP_SIZE.height,
      )

      const blob = await new Promise((resolve) => {
        canvas.toBlob(resolve, 'image/png')
      })

      if (!blob) {
        throw new Error('The photo strip could not be downloaded.')
      }

      const downloadUrl = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = 'cams-studio-photo-strip.png'
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000)
    } catch (error) {
      setDownloadError('Unable to download the photo strip. Please try again.')
      console.error('Photo strip download failed:', error)
    }
  }

  const isComplete = photos.length === PHOTO_COUNT && completed

  return (
    <main
      className={`content-wrapper filter-selection-content--capture${
        isComplete ? ' filter-selection-content--complete' : ''
      }`}
      aria-labelledby={isComplete ? undefined : 'capture-title'}
      aria-label={isComplete ? 'Completed photo strip' : undefined}
    >
      {!isComplete && (
        <h1 className="capture-page__title" id="capture-title">
          ready your perfect smile :)
        </h1>
      )}
      <CameraPreview
        videoRef={videoRef}
        cameraStatus={cameraStatus}
        cameraError={cameraError}
        captureError={captureError}
        countdown={sessionActive ? countdown : null}
        filter={filter}
        hidden={isComplete}
        flashVisible={flashVisible}
        onSwitchCamera={switchCamera}
        cameraSwitchDisabled={cameraStatus !== 'ready' || sessionActive}
        facingMode={facingMode}
      />
      {isComplete && (
        <CapturedPhotoStrip photos={photos} design={stripDesign} />
      )}
      {isComplete && downloadError && (
        <p className="capture-page__download-error" role="alert">
          {downloadError}
        </p>
      )}
      <CaptureControls
        complete={isComplete}
        onBack={onBack}
        onDownload={downloadPhotoStrip}
        onRetake={retakePhotos}
        onStart={startSession}
        disabled={cameraStatus !== 'ready' || sessionActive}
      />
    </main>
  )
}

export default CapturePage
