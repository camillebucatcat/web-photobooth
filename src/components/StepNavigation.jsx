import { ArrowLeft, ArrowRight } from '@phosphor-icons/react'

function StepNavigation({ onBack, onNext }) {
  return (
    <nav className="step-navigation" aria-label="Photobooth setup">
      <button
        className="button step-navigation__button"
        type="button"
        onClick={onBack}
      >
        <ArrowLeft size={20} weight="regular" aria-hidden="true" />
        <span>back</span>
      </button>
      <button
        className="button step-navigation__button"
        type="button"
        onClick={onNext}
      >
        <span>next</span>
        <ArrowRight size={20} weight="regular" aria-hidden="true" />
      </button>
    </nav>
  )
}

export default StepNavigation
