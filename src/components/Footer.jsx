function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <p>Savannah Kitchen — fresh food, made with care.</p>
      <p>&copy; {year} Savannah Kitchen. All rights reserved.</p>
    </footer>
  )
}

export default Footer