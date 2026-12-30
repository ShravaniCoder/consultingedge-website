const paths = {
  facebook: 'M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.2A22 22 0 0 0 14.6 2C12 2 10.3 3.6 10.3 6.4v2.1H7.5V12h2.8v10H14V12h2.7l.5-3.5Z',
  instagram: 'M8 2h8a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V8a6 6 0 0 1 6-6Zm0 2a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4Zm4 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.3-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z',
  linkedin: 'M3 9h4v12H3ZM5 3a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 5 3Zm4.5 6h3.8v1.7c.6-1 1.9-2 3.9-2 3.7 0 4.3 2.4 4.3 5.5V21h-4v-6c0-1.5 0-3.2-2-3.2s-2 1.5-2 3.1V21h-4Z',
}

export default function SocialIcon({ id }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" fillRule="evenodd" aria-hidden="true">
      <path d={paths[id]} />
    </svg>
  )
}
