const footerColumns = [
  {
    title: "Shop",
    links: ["Kurta Sets", "Co-ords", "Dresses", "Sale"]
  },
  {
    title: "About",
    links: ["Our Story", "Store Locator", "Careers", "Contact"]
  },
  {
    title: "Help",
    links: ["Shipping", "Returns", "Size Guide", "FAQs"]
  }
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a href="/" className="brand-mark">
            House of Priya
          </a>
          <p className="footer-copy">
            A React storefront starter inspired by premium ethnic wear brands.
          </p>
        </div>
        {footerColumns.map((column) => (
          <div key={column.title}>
            <h3>{column.title}</h3>
            {column.links.map((link) => (
              <a href="/" key={link}>
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>
    </footer>
  );
}
