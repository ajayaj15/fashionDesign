export default function TestimonialStrip({ items }) {
  return (
    <section className="section accent-section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Loved by Customers</p>
          <h2>What people appreciate most</h2>
        </div>
        <div className="testimonial-grid">
          {items.map((item) => (
            <article className="testimonial-card" key={item.name}>
              <p>"{item.quote}"</p>
              <strong>{item.name}</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
