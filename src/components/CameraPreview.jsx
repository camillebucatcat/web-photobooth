function CameraPreview({
  videoRef,
  cameraStatus,
  cameraError,
  captureError,
  countdown,
  filter,
  flashVisible = false,
  hidden = false,
}) {
  const mediaClassName = `camera-preview__media camera-preview__media--${filter}`

  return (
    <div
      className="camera-preview"
      role="region"
      aria-label="Camera preview"
      hidden={hidden}
    >
      <video
        ref={videoRef}
        className={`${mediaClassName} camera-preview__video`}
        autoPlay
        muted
        playsInline
        aria-hidden="true"
      />
      {flashVisible && (
        <div className="camera-preview__flash" aria-hidden="true" />
      )}
      {cameraStatus === 'loading' && (
        <p className="camera-preview__message">starting camera…</p>
      )}
      {cameraStatus === 'error' && (
        <p className="camera-preview__message" role="alert">
          {cameraError}
        </p>
      )}
      {captureError && (
        <p className="camera-preview__message" role="alert">
          {captureError}
        </p>
      )}
      {countdown !== null && (
        <span className="camera-preview__countdown" aria-live="assertive">
          {countdown}
        </span>
      )}
    </div>
  )
}

export default CameraPreview
