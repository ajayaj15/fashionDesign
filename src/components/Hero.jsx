export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Spring Summer 2026</p>
          <h1>Celebration wear with an everyday soul.</h1>
          <p className="hero-text">
            Discover modern Indian silhouettes, easy festive layering, and
            breezy prints designed for daily elegance.
          </p>
          <div className="hero-actions">
            <a href="/" className="button button-primary">
              Shop New In
            </a>
            <a href="/" className="button button-secondary">
              Explore Collections
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card hero-card-large">
            <span>Festive Edit</span>
          </div>
          <div className="hero-card hero-card-small">
            <span>Everyday Comfort</span>
          </div>
        </div>
      </div>
    </section>
  );
}
