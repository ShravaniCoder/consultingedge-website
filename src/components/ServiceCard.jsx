import { Link } from 'react-router-dom'
import ArrowRight from 'lucide-react/icons/arrow-right'
import { servicePath } from '@/data/services'

export default function ServiceCard({ service }) {
  return (
    <Link to={servicePath(service.slug)} className="fill flex h-full min-h-64 flex-col rounded-2xl bg-silver p-6 pb-22 lg:min-h-80 lg:p-7 lg:pb-22">
      <h3 className="h-item">{service.title}</h3>
      <p className="mt-3 text-steel">{service.short}</p>
      <span className="fill-dot" aria-hidden="true"><ArrowRight size={20} /></span>
    </Link>
  )
}
