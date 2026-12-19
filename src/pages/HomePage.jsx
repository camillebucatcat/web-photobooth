import WelcomePortrait from '../components/WelcomePortrait.jsx'

function HomePage({ onReady }) {
  return (
    <main className="home-page" aria-labelledby="home-title">
      <section className="welcome-section">
        <WelcomePortrait />
        <h1 className="welcome-section__message" id="home-title">
          Welcome to my studio!
          <br />
          I’m Cams—ready to strike a pose?
        </h1>
        <button
          className="button welcome-section__button"
          type="button"
          onClick={onReady}
        >
          ready!
        </button>
      </section>
    </main>
  )
}

export default HomePage
