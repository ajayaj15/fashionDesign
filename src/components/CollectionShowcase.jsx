export default function CollectionShowcase({ items }) {
  return (
    <section className="section muted-section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Curated Stories</p>
          <h2>Collections designed around real occasions</h2>
        </div>
        <div className="collection-grid">
          {items.map((item) => (
            <article className="collection-card" key={item.title}>
              <p className="collection-tag">{item.tag}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <a href="/">View edit</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
