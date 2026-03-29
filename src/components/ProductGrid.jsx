export default function ProductGrid({ items }) {
  return (
    <section className="section container">
      <div className="section-heading with-action">
        <div>
          <p className="eyebrow">Best Sellers</p>
          <h2>Popular picks this week</h2>
        </div>
        <a href="/">View all products</a>
      </div>
      <div className="product-grid">
        {items.map((item) => (
          <article className="product-card" key={item.name}>
            <div
              className="product-image"
              style={{ backgroundImage: `linear-gradient(160deg, ${item.colors[0]}, ${item.colors[1]})` }}
            >
              <img src={item.image} alt={item.name} />
              <span>{item.badge}</span>
            </div>
            <div className="product-copy">
              <h3>{item.name}</h3>
              <p>{item.category}</p>
              <div className="product-meta">
                <strong>{item.price}</strong>
                <a href="/">Add to cart</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
