function SiteHeader() {
  return (
    <header className="site-header">
      <a className="site-brand" href="/" aria-label="Cams Studio home">
        <span>cams</span>
        <svg
          className="site-brand__camera"
          viewBox="0 0 32 40"
          aria-hidden="true"
        >
          <rect x="3" y="2" width="26" height="36" rx="4" />
          <circle cx="16" cy="12" r="6" />
          <circle cx="16" cy="12" r="3.5" />
          <path d="M7 23h18M7 26h18M7 29h18" />
        </svg>
        <span>studio</span>
      </a>
    </header>
  )
}

export default SiteHeader
