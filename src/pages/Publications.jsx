import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Search from 'lucide-react/icons/search'
import Headline from '@/components/Headline'
import FrameImage from '@/components/FrameImage'
import PublicationCard from '@/components/PublicationCard'
import { publications, topics } from '@/data/publications'

export default function Publications() {
  const [topic, setTopic] = useState('All')
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return publications.filter((p) => (topic === 'All' || p.topic === topic) && (!q || `${p.title} ${p.summary} ${p.topic}`.toLowerCase().includes(q)))
  }, [topic, query])

  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-6 lg:pt-44 lg:pb-20">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-7">
            <Headline lines={['Notes on GST,', 'direct tax and', 'budget policy']} />
            <p className="lead mt-8 max-w-xl text-steel">Our alerts, articles and webinar decks from 2020, free to read and download.</p>
          </div>
          <FrameImage name="newspaper" alt="Person in a suit reading the business section of a newspaper" accent priority sizes="(min-width: 1024px) 40vw, 100vw" position="25% 50%" className="aspect-[5/4] lg:col-span-5 lg:aspect-square" />
        </div>
      </section>

      <section className="wrap py-14 lg:py-20" aria-label="Publications">
        <div className="mb-8 grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
            {['All', ...topics].map((t) => (
              <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)} className="min-h-11 rounded-full border border-ink/25 px-5 font-medium transition-colors duration-300 hover:border-ink hover:text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white">
                {t}
              </button>
            ))}
          </div>
          <label className="relative block">
            <span className="sr-only">Search publications</span>
            <Search size={20} aria-hidden="true" className="absolute top-1/2 left-4 z-10 -translate-y-1/2 text-steel" />
            <input id="publication-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search publications" className="field !mt-0 !rounded-full !pl-12" />
          </label>
        </div>
        <h2 className="sr-only">Results</h2>
        <p role="status" className="mb-5 text-steel">{results.length} {results.length === 1 ? 'publication' : 'publications'}</p>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          <AnimatePresence initial={false} mode="popLayout">
            {results.map((p) => (
              <motion.li key={p.slug} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                <PublicationCard item={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {results.length === 0 && (
          <div className="py-14">
            <p className="h-item font-semibold text-ink">Nothing matches that search.</p>
            <button type="button" onClick={() => { setQuery(''); setTopic('All') }} className="link mt-3 font-semibold text-brand">Show all publications</button>
          </div>
        )}
        <p className="mt-10 max-w-2xl text-steel">These notes describe the law on the date they were written, and rules have changed since. Please check the current position with us before acting on them.</p>
      </section>
    </>
  )
}
