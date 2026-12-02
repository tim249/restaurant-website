import { Routes, Route, Link } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import Contact from './pages/Contact.jsx'

function App() {
  return (
    <div className="app">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="*"
          element={
            <main className="page">
              <h1>Page not found</h1>
              <p>
                Sorry, we could not find that page. <Link to="/">Go home</Link>
              </p>
            </main>
          }
        />
      </Routes>

      <Footer />
    </div>
  )
}

export default App