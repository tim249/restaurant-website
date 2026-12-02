import restaurantInfo, { mapLink } from '../data/restaurantInfo.js'
import ContactForm from '../components/ContactForm.jsx'

function Contact() {
  // Remove spaces so the phone link works, e.g. "+256700000000".
  const phoneForLink = restaurantInfo.phone.replace(/\s/g, '')

  return (
    <main className="page">
      <h1>Contact Us</h1>
      <p className="menu-intro">
        We would love to hear from you. Visit us, call us, or send a message.
      </p>

      <div className="contact-grid">
        <section className="contact-card" aria-labelledby="find-us-heading">
          <h2 id="find-us-heading">Find us</h2>
          <address>
            <p>{restaurantInfo.address}</p>
            <p>
              Phone: <a href={`tel:${phoneForLink}`}>{restaurantInfo.phone}</a>
            </p>
            <p>
              Email:{' '}
              <a href={`mailto:${restaurantInfo.email}`}>
                {restaurantInfo.email}
              </a>
            </p>
          </address>
          <a
            className="button"
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Google Maps
          </a>
        </section>

        <section className="contact-card" aria-labelledby="hours-heading-contact">
          <h2 id="hours-heading-contact">Opening hours</h2>
          <ul className="hours-list">
            {restaurantInfo.openingHours.map((item) => (
              <li key={item.days}>
                <span>{item.days}</span>
                <span>{item.hours}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <ContactForm />
    </main>
  )
}

export default Contact