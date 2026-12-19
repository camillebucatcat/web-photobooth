import {
  ArrowLeft,
  Camera,
  DownloadSimple,
} from '@phosphor-icons/react'

function CaptureControls({
  complete,
  disabled,
  onBack,
  onDownload,
  onRetake,
  onStart,
}) {
  if (complete) {
    return (
      <nav
        className="capture-controls capture-controls--complete"
        aria-label="Captured photo actions"
      >
        <button
          className="button capture-controls__button capture-controls__button--download"
          type="button"
          onClick={onDownload}
        >
          <span>download</span>
          <DownloadSimple size={20} weight="regular" aria-hidden="true" />
        </button>
        <button
          className="button capture-controls__button capture-controls__button--retake"
          type="button"
          onClick={onRetake}
        >
          <span>retake</span>
          <Camera size={20} weight="regular" aria-hidden="true" />
        </button>
      </nav>
    )
  }

  return (
    <nav className="capture-controls" aria-label="Photo capture">
      <button
        className="button capture-controls__button"
        type="button"
        onClick={onBack}
      >
        <ArrowLeft size={20} weight="regular" aria-hidden="true" />
        <span>back</span>
      </button>
      <button
        className="button capture-controls__button"
        type="button"
        onClick={onStart}
        disabled={disabled}
      >
        <span>start</span>
        <Camera size={20} weight="regular" aria-hidden="true" />
      </button>
    </nav>
  )
}

export default CaptureControls
