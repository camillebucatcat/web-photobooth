import { useState } from 'react'
import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import blackStrip from '../assets/strips/black-strip.png'
import darkFrames from '../assets/strips/dark-frames.png'
import lightFrames from '../assets/strips/light-frames.png'
import pinkBows from '../assets/strips/pink-bows.png'

const stripDesigns = [
  { id: 'black-strip', name: 'Black strip', image: blackStrip },
  { id: 'pink-bows', name: 'Pink bows', image: pinkBows },
  { id: 'dark-frames', name: 'Dark frames', image: darkFrames },
  { id: 'light-frames', name: 'Light frames', image: lightFrames },
]

function StripCarousel() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const selectedDesign = stripDesigns[selectedIndex]

  function showPreviousDesign() {
    setSelectedIndex((index) => (index - 1 + stripDesigns.length) % stripDesigns.length)
  }

  function showNextDesign() {
    setSelectedIndex((index) => (index + 1) % stripDesigns.length)
  }

  return (
    <div className="strip-carousel" role="group" aria-label="Strip designs">
      <button
        className="strip-carousel__arrow"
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
        className="strip-carousel__arrow"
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
