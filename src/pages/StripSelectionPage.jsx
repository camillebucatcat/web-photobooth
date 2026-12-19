import StepNavigation from '../components/StepNavigation.jsx'
import StripCarousel from '../components/StripCarousel.jsx'

function StripSelectionPage({ onBack }) {
  return (
    <main className="strip-selection" aria-labelledby="strip-selection-title">
      <h1 className="strip-selection__title" id="strip-selection-title">
        choose your layout
      </h1>
      <StripCarousel />
      <StepNavigation onBack={onBack} />
    </main>
  )
}

export default StripSelectionPage
