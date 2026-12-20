import { useEffect, useRef } from 'react'
import { Sparkle } from '@phosphor-icons/react'
import { STRIP_PHOTO_SLOTS, STRIP_SIZE } from '../utils/stripDesigns.js'
import { playPrintingSound } from '../utils/soundEffects.js'

function CapturedPhotoStrip({ photos, design }) {
  const printingSoundPlayedRef = useRef(false)

  useEffect(() => {
    if (printingSoundPlayedRef.current) return

    printingSoundPlayedRef.current = true
    playPrintingSound()
  }, [])

  return (
    <figure className="captured-result">
      <Sparkle
        className="captured-result__sparkle"
        size={28}
        weight="regular"
        aria-hidden="true"
      />
      <div
        className="captured-strip"
        role="group"
        aria-label="Captured photos"
        data-design-id={design.id}
        style={{ aspectRatio: `${STRIP_SIZE.width} / ${STRIP_SIZE.height}` }}
      >
        <div className="captured-strip__photos">
          {photos.map((photo, index) => {
            const slot = STRIP_PHOTO_SLOTS[index]
            return (
              <div
                className="captured-strip__photo-slot"
                key={index}
                style={{
                  left: `${(slot.left / STRIP_SIZE.width) * 100}%`,
                  top: `${(slot.top / STRIP_SIZE.height) * 100}%`,
                  width: `${(slot.width / STRIP_SIZE.width) * 100}%`,
                  height: `${(slot.height / STRIP_SIZE.height) * 100}%`,
                }}
              >
                <img
                  className="captured-strip__photo"
                  src={photo}
                  alt={`Captured photo ${index + 1}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                />
              </div>
            )
          })}
        </div>
        <img
          className="captured-strip__design"
          src={design.image}
          alt=""
          aria-hidden="true"
        />
      </div>
    </figure>
  )
}

export default CapturedPhotoStrip
