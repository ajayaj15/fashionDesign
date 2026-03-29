export default function CategoryGrid({ items }) {
  return (
    <section className="section container">
      <div className="section-heading">
        <p className="eyebrow">Shop by Category</p>
        <h2>Signature ethnic essentials</h2>
      </div>
      <div className="category-grid">
        {items.map((item) => (
          <article className="category-card" key={item.title}>
            <div className="media-frame">
              <img
                className="category-image"
                src={item.image}
                alt={item.title}
                style={{ backgroundImage: `linear-gradient(135deg, ${item.colors[0]}, ${item.colors[1]})` }}
              />
            </div>
            <div className="category-copy">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
