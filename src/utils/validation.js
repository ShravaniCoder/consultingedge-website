export const MESSAGE_LIMIT = 1000

export function validateContact({ name, phone, email, message }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Enter your name.'
  if (phone.replace(/\D/g, '').length < 8) errors.phone = 'Enter a phone number with at least 8 digits.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errors.email = 'Enter an email address, such as name@company.com.'
  if (message.length > MESSAGE_LIMIT) errors.message = `Keep the message under ${MESSAGE_LIMIT} characters.`
  return errors
}
