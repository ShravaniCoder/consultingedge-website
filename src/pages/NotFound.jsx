import Headline from '@/components/Headline'
import Button from '@/components/Button'

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[85svh] flex-col justify-center pt-32 pb-20">
      <Headline lines={['This page is not', 'in our books']} />
      <p className="lead mt-6 max-w-lg text-steel">It may have moved, or the address may be mistyped.</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Button to="/">Go to the home page</Button>
        <Button to="/services/" variant="line" icon={null}>See our services</Button>
      </div>
    </section>
  )
}
