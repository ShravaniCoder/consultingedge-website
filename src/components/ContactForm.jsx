import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import LoaderCircle from 'lucide-react/icons/loader-circle'
import Button from './Button'
import { useContactForm } from '@/hooks/useContactForm'
import { MESSAGE_LIMIT } from '@/utils/validation'
import { getService, practices, servicesIn } from '@/data/services'
import { company } from '@/data/company'

function Field({ name, label, error, children, hint }) {
  return (
    <div>
      <label htmlFor={name} className="block font-medium text-ink">{label}</label>
      {children}
      {error ? <p id={`${name}-error`} className="mt-1 text-[0.9375rem] font-medium text-brand">{error}</p> : hint}
    </div>
  )
}

export default function ContactForm() {
  const { values, errors, status, setField, submit, mailto, reset } = useContactForm()
  const [params] = useSearchParams()
  const requested = getService(params.get('service'))?.title
  const result = useRef(null)

  useEffect(() => { if (requested) setField('service', requested) }, [requested])
  useEffect(() => { if (status === 'sent' || status === 'failed') result.current?.focus() }, [status])

  if (status === 'sent') {
    return (
      <div ref={result} tabIndex={-1} role="status" className="on-ink rounded-2xl p-6 outline-none sm:p-8">
        <h2 className="h-section">Message sent</h2>
        <p className="lead mt-4 max-w-md">Thank you for writing. We will reply to the email address you gave us.</p>
        <div className="mt-6"><Button type="button" icon={null} onClick={reset}>Send another message</Button></div>
      </div>
    )
  }

  const input = (name) => ({
    id: name, name, value: values[name], className: 'field',
    onChange: (e) => setField(name, e.target.value),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <Field name="name" label="Name" error={errors.name}><input {...input('name')} type="text" autoComplete="name" required /></Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="phone" label="Phone number" error={errors.phone}><input {...input('phone')} type="tel" inputMode="tel" autoComplete="tel" required /></Field>
        <Field name="email" label="Email address" error={errors.email}><input {...input('email')} type="email" inputMode="email" autoCapitalize="none" autoComplete="email" required /></Field>
      </div>
      <Field name="service" label="Service (optional)">
        <select {...input('service')}>
          <option value="">Not sure yet</option>
          {practices.map((p) => (
            <optgroup key={p.id} label={p.title}>
              {servicesIn(p.id).map((s) => <option key={s.slug}>{s.title}</option>)}
            </optgroup>
          ))}
        </select>
      </Field>
      <Field name="message" label="Message (optional)" error={errors.message} hint={values.message.length > MESSAGE_LIMIT - 200 && <p className="mt-1 text-right text-steel tabular-nums">{values.message.length} / {MESSAGE_LIMIT}</p>}>
        <textarea {...input('message')} rows={3} maxLength={MESSAGE_LIMIT} />
      </Field>
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="website">Leave this empty</label>
        <input {...input('website')} type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {status === 'failed' && (
        <div ref={result} tabIndex={-1} role="alert" className="rounded-xl border-2 border-brand p-4 outline-none">
          <p className="font-semibold">Your message was not sent.</p>
          <p className="mt-1">Nothing you typed is lost. <a href={mailto} className="font-semibold text-brand underline underline-offset-4">Send it from your email app</a>, or call us on <a href={company.phoneHref} className="font-semibold whitespace-nowrap text-brand underline underline-offset-4">{company.phone}</a>.</p>
        </div>
      )}
      <div className="max-sm:[&_.btn]:w-full max-sm:[&_.btn]:justify-between">
        <Button type="submit" disabled={status === 'sending'} icon={status === 'sending' ? null : undefined}>
          {status === 'sending' ? <><LoaderCircle size={19} className="animate-spin" aria-hidden="true" />Sending</> : 'Send message'}
        </Button>
      </div>
    </form>
  )
}
