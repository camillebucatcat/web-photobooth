function SiteHeader() {
  return (
    <header className="site-header">
      <a className="site-brand" href="/" aria-label="Web Photobooth home">
        <span className="site-brand__mark" aria-hidden="true">
          W
        </span>
        <span>Web Photobooth</span>
      </a>
      <span className="site-header__status">Starter project</span>
    </header>
  )
}

export default SiteHeader
