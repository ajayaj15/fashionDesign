export default function Newsletter() {
  return (
    <section className="section container">
      <div className="newsletter-box">
        <div>
          <p className="eyebrow">Join the List</p>
          <h2>Get launch drops and seasonal offers first.</h2>
        </div>
        <form className="newsletter-form">
          <input type="email" placeholder="Enter your email" />
          <button type="submit" className="button button-primary">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
