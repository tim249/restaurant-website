// Checks the contact form values and returns an object of error messages.
// An empty object means everything is fine.
export function validateContact({ name, email, message }) {
  const errors = {}

  const cleanName = name.trim()
  const cleanEmail = email.trim()
  const cleanMessage = message.trim()

  if (cleanName === '') {
    errors.name = 'Please enter your name.'
  } else if (cleanName.length > 100) {
    errors.name = 'Your name is too long (100 characters maximum).'
  }

  if (cleanEmail === '') {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    errors.email = 'Please enter a valid email address, like name@example.com.'
  } else if (cleanEmail.length > 254) {
    errors.email = 'Your email address is too long.'
  }

  if (cleanMessage === '') {
    errors.message = 'Please enter a message.'
  } else if (cleanMessage.length < 10) {
    errors.message = 'Your message is a bit short. Please write at least 10 characters.'
  } else if (cleanMessage.length > 2000) {
    errors.message = 'Your message is too long (2000 characters maximum).'
  }

  return errors
}