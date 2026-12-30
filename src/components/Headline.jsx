/** Page title whose lines rise into place with CSS, so it never waits for JavaScript. */
export default function Headline({ lines, className = '' }) {
  return (
    <h1 className={`rise h-page ${className}`}>
      {lines.map((line, i) => (
        <span key={line} style={{ '--d': i }}>
          {line}{' '}
        </span>
      ))}
    </h1>
  )
}
