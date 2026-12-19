import portrait from '../assets/welcome-portrait.png'

function WelcomePortrait() {
  return (
    <img
      className="welcome-section__portrait"
      src={portrait}
      alt=""
      aria-hidden="true"
    />
  )
}

export default WelcomePortrait
