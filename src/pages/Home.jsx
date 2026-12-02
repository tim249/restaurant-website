import { Link } from 'react-router-dom'
import restaurantInfo from '../data/restaurantInfo.js'

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>{restaurantInfo.name}</h1>
          <p className="welcome">
            Welcome! We cook fresh, hearty meals every day using local
            ingredients. Come hungry and stay as long as you like.
          </p>
          <Link className="button" to="/menu">
            View our menu
          </Link>
        </div>

        <img
          className="hero-image"
          src="/images/hero.jpg"
          alt="A platter of grilled chicken with chips and salad"
        />
      </section>

      <section className="hours" aria-labelledby="hours-heading">
        <h2 id="hours-heading">Opening hours</h2>
        <ul>
          {restaurantInfo.openingHours.map((item) => (
            <li key={item.days}>
              <span>{item.days}</span>
              <span>{item.hours}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default Home