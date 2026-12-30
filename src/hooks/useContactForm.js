import { useState } from 'react'
import { company } from '@/data/company'
import { validateContact } from '@/utils/validation'

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact.php'
const EMPTY = { name: '', phone: '', email: '', service: '', message: '', website: '' }

/** State, validation and delivery for the enquiry form. status: idle | sending | sent | failed */
export function useContactForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const setField = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }))
    setErrors(({ [name]: _cleared, ...rest }) => rest)
  }

  const submit = async (event) => {
    event.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid]?.focus()
      return
    }
    setStatus('sending')
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      const result = await response.json()
      if (!response.ok || !result.ok) throw new Error('Not delivered')
      setStatus('sent')
      setValues(EMPTY)
    } catch {
      setStatus('failed')
    }
  }

  const mailto = `mailto:${company.email}?subject=${encodeURIComponent(`Enquiry from ${values.name}`)}&body=${encodeURIComponent(
    `${values.message}\n\nService: ${values.service || 'Not specified'}\nName: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}`,
  )}`

  return { values, errors, status, setField, submit, mailto, reset: () => setStatus('idle') }
}
