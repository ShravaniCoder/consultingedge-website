import { useRef } from 'react'
import { useScrollScene } from '@/hooks/useScrollScene'

/** Text that inks in word by word as the reader scrolls through it. */
export default function ScrubText({ as: Tag = 'p', children, className }) {
  const ref = useRef(null)
  useScrollScene(ref, (gsap, el) => {
    gsap.fromTo(
      el.querySelectorAll('span'),
      { opacity: 0.74 }, // faintest value that keeps this text at 4.5:1 on every background
      { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 55%', scrub: 0.4 } },
    )
  })
  return (
    <Tag ref={ref} className={className}>
      {children.split(' ').map((word, i) => (
        <span key={i}>{word} </span>
      ))}
    </Tag>
  )
}
