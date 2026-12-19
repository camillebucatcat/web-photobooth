function HomePage() {
  return (
    <main className="home-page" aria-labelledby="home-title">
      <section className="welcome-card">
        <p className="welcome-card__eyebrow">React + Vite</p>
        <h1 id="home-title">Your next idea starts here.</h1>
        <p className="welcome-card__description">
          A simple, responsive foundation—ready for the features you want to
          build.
        </p>
      </section>
    </main>
  )
}

export default HomePage
