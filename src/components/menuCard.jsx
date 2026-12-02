function MenuCard({ name, description, price }) {
  return (
    <article className="menu-card">
      <div className="menu-card-top">
        <h2>{name}</h2>
        <p className="price">UGX {price.toLocaleString('en-US')}</p>
      </div>
      <p>{description}</p>
    </article>
  )
}

export default MenuCard