import { ArrowLeft, ArrowRight } from '@phosphor-icons/react'

function StepNavigation({ onBack }) {
  return (
    <nav className="step-navigation" aria-label="Photobooth setup">
      <button
        className="step-navigation__button"
        type="button"
        onClick={onBack}
      >
        <ArrowLeft size={20} weight="regular" aria-hidden="true" />
        <span>back</span>
      </button>
      <button className="step-navigation__button" type="button">
        <span>next</span>
        <ArrowRight size={20} weight="regular" aria-hidden="true" />
      </button>
    </nav>
  )
}

export default StepNavigation
