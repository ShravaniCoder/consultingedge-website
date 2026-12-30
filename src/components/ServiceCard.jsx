import { Link } from 'react-router-dom'
import ArrowRight from 'lucide-react/icons/arrow-right'
import { servicePath } from '@/data/services'

export default function ServiceCard({ service }) {
  return (
    <Link to={servicePath(service.slug)} className="fill flex h-full min-h-28 flex-col rounded-2xl bg-silver p-5 pr-20 sm:min-h-44 sm:pr-5 sm:pb-20 lg:min-h-60 lg:p-6 lg:pb-20">
      <h3 className="h-item">{service.title}</h3>
      <p className="mt-2 text-steel">{service.short}</p>
      <span className="fill-dot" aria-hidden="true"><ArrowRight size={20} /></span>
    </Link>
  )
}
