import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import { STRIP_DESIGNS } from '../utils/stripDesigns.js'

function StripCarousel({ selectedDesign, onSelectDesign }) {
  const selectedIndex = STRIP_DESIGNS.findIndex(
    (design) => design.id === selectedDesign.id,
  )

  function showPreviousDesign() {
    const previousIndex =
      (selectedIndex - 1 + STRIP_DESIGNS.length) % STRIP_DESIGNS.length
    onSelectDesign(STRIP_DESIGNS[previousIndex])
  }

  function showNextDesign() {
    const nextIndex = (selectedIndex + 1) % STRIP_DESIGNS.length
    onSelectDesign(STRIP_DESIGNS[nextIndex])
  }

  return (
    <div className="strip-carousel" role="group" aria-label="Strip designs">
      <button
        className="button button--icon strip-carousel__arrow"
        type="button"
        aria-label="Previous strip design"
        onClick={showPreviousDesign}
      >
        <CaretLeft size={24} weight="regular" aria-hidden="true" />
      </button>
      <div className="strip-carousel__preview" aria-live="polite">
        <img
          key={selectedDesign.id}
          className="strip-carousel__image"
          src={selectedDesign.image}
          alt={`${selectedDesign.name} photobooth strip design`}
        />
      </div>
      <button
        className="button button--icon strip-carousel__arrow"
        type="button"
        aria-label="Next strip design"
        onClick={showNextDesign}
      >
        <CaretRight size={24} weight="regular" aria-hidden="true" />
      </button>
    </div>
  )
}

export default StripCarousel
