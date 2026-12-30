import { Link } from 'react-router-dom'
import ArrowRight from 'lucide-react/icons/arrow-right'

export default function Button({ to, href, variant = 'primary', icon: Icon = ArrowRight, children, ...rest }) {
  const props = { className: `btn btn-${variant}`, ...rest }
  const content = (
    <>
      {children}
      {Icon && <span className="btn-dot"><Icon size={18} aria-hidden="true" /></span>}
    </>
  )
  if (to) return <Link to={to} {...props}>{content}</Link>
  if (href) return <a href={href} {...props}>{content}</a>
  return <button {...props}>{content}</button>
}
