import MenuCard from '../components/menuCard.jsx'
import menuItems from '../data/menuitems.js'

function Menu() {
  return (
    <main className="page">
      <h1>Our Menu</h1>
      <p className="menu-intro">
        Freshly prepared every day. Prices are in Ugandan shillings (UGX).
      </p>

      <div className="menu-grid">
        {menuItems.map((item) => (
          <MenuCard
            key={item.id}
            name={item.name}
            description={item.description}
            price={item.price}
          />
        ))}
      </div>
    </main>
  )
}

export default Menu