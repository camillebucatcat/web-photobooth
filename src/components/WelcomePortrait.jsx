function WelcomePortrait() {
  return (
    <svg
      className="welcome-section__portrait"
      viewBox="0 0 120 150"
      aria-hidden="true"
    >
      <g className="welcome-portrait__lines">
        <path d="M25 92c-6-16-9-33-4-52C26 19 39 10 54 11c8-8 22-7 32 0 13 9 19 24 19 44 0 16-3 29-8 40" />
        <path d="M23 56c-3 22 5 41 2 55-2 9-8 15-12 26 10-7 15-16 18-25" />
        <path d="M102 57c4 22-4 42-1 55 2 9 7 16 11 25-9-7-15-16-18-26" />
        <path d="M29 49c1-15 8-29 21-33m-8 3c12-8 29-6 39 3 10 9 15 23 14 39" />
        <path d="M32 51c-2 12-1 23 5 32 5 8 13 12 23 12 12 0 20-5 25-14 5-9 5-20 1-31" />
        <path d="M36 51c3-10 9-15 16-17m-11 20c4-7 8-10 14-10m1-8c3 7 8 11 15 13m-9-15c8 5 13 11 16 20" />
        <path d="M35 54c-5-3-9-2-12 2m64-2c5-3 9-2 12 2" />
        <path d="M44 54c-5 0-8 4-8 9s3 9 8 9h8c4 0 7-4 7-9s-3-9-7-9h-8Zm24 0c-4 0-7 4-7 9s3 9 7 9h8c5 0 8-4 8-9s-3-9-8-9h-8Zm-7 6h-3" />
        <path d="M58 67c-1 4-3 7-3 9 0 2 2 3 5 3" />
        <path d="M48 82c7 4 16 4 23 0" />
        <path d="M41 94c0 11-2 19-9 27m46-27c0 11 2 19 9 27" />
        <path d="M42 96c5 7 11 10 18 10s13-3 18-10m-43 26c-7 8-10 17-11 28m55-28c7 8 10 17 11 28" />
        <path d="M39 100c-1 10 2 17 8 22m34-22c1 10-2 17-8 22" />
        <path d="M28 115c-2 12 1 21 7 29m57-29c2 12-1 21-7 29" />
        <circle className="welcome-portrait__eye" cx="47" cy="62" r="1.5" />
        <circle className="welcome-portrait__eye" cx="73" cy="62" r="1.5" />
        <circle className="welcome-portrait__cheek" cx="35" cy="72" r="2.2" />
        <circle className="welcome-portrait__cheek" cx="85" cy="72" r="2.2" />
      </g>
    </svg>
  )
}

export default WelcomePortrait
