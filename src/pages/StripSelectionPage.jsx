import StepNavigation from '../components/StepNavigation.jsx'
import StripCarousel from '../components/StripCarousel.jsx'

function StripSelectionPage({
  selectedStrip,
  onSelectStrip,
  onBack,
  onNext,
}) {
  return (
    <main
      className="filter-selection-content filter-selection-content--strip"
      aria-labelledby="strip-selection-title"
    >
      <h1 className="strip-selection__title" id="strip-selection-title">
        choose your layout
      </h1>
      <StripCarousel
        selectedDesign={selectedStrip}
        onSelectDesign={onSelectStrip}
      />
      <StepNavigation onBack={onBack} onNext={onNext} />
    </main>
  )
}

export default StripSelectionPage
