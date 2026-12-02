import { useState } from 'react'

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  // status can be: 'idle', 'sending', 'success' or 'error'
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')

  // Runs every time the visitor types in a field.
  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }

  // Runs when the visitor presses "Send message".
  async function handleSubmit(event) {
    event.preventDefault() // stop the browser reloading the page
    setStatus('sending')
    setErrors({})
    setFeedback('')

    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const result = await response.json()

      if (response.ok && result.success) {
        setStatus('success')
        setFeedback(result.message)
        setForm({ name: '', email: '', message: '' }) // empty the form
      } else {
        setStatus('error')
        setFeedback(result.message || 'Something went wrong. Please try again.')
        setErrors(result.errors || {})
      }
    } catch {
      // This happens if PHP is not running or the network is down.
      setStatus('error')
      setFeedback(
        'We could not reach the server. Please check your connection and try again.'
      )
    }
  }

  return (
    <section className="contact-form-section" aria-labelledby="form-heading">
      <h2 id="form-heading">Send us a message</h2>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            maxLength={100}
            required
          />
          {errors.name && <p className="field-error">{errors.name}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            maxLength={254}
            required
          />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            maxLength={2000}
            required
          />
          {errors.message && <p className="field-error">{errors.message}</p>}
        </div>

        <button className="button" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </form>

      {status === 'success' && (
        <p className="form-message form-success" role="status">
          {feedback}
        </p>
      )}
      {status === 'error' && (
        <p className="form-message form-error" role="alert">
          {feedback}
        </p>
      )}
    </section>
  )
}

export default ContactForm