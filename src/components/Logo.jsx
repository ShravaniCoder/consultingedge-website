import LogoMark from './LogoMark'

/** Logo with its wordmark, always in the original grey and red, so always place it on white. */
export default function Logo({ className = '' }) {
  return (
    <span className={`logo inline-flex items-center gap-3 ${className}`}>
      <LogoMark animate className="h-8 w-auto shrink-0 sm:h-9" />
      <span className="text-lg leading-none font-bold tracking-tight sm:text-xl">
        <span className="text-[#33373c]">CONSULTING</span><span className="text-[#c30118]">EDGE</span>
      </span>
    </span>
  )
}
