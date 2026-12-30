import ArrowDownToLine from 'lucide-react/icons/arrow-down-to-line'

export default function PublicationCard({ item }) {
  return (
    <a href={item.href} target="_blank" rel="noopener" className="fill flex h-full min-h-72 flex-col rounded-2xl bg-silver p-6 lg:p-7">
      <p className="font-medium text-brand">{item.topic}</p>
      <h3 className="h-item mt-3">{item.title}</h3>
      <p className="mt-3 mb-8 text-steel">{item.summary}</p>
      <p className="mt-auto pr-16 text-steel">PDF, {item.pages} {item.pages === 1 ? 'page' : 'pages'}, {item.size}</p>
      <span className="fill-dot" aria-hidden="true"><ArrowDownToLine size={19} /></span>
    </a>
  )
}
