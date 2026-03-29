const navItems = ["New Arrivals", "Kurta Sets", "Dresses", "Sale", "Stores"];

export default function Header() {
  return (
    <header className="site-header">
      <div className="promo-bar">Free shipping on orders above Rs. 1999</div>
      <div className="header-main container">
        <button className="nav-toggle" aria-label="Open navigation">
          Menu
        </button>
        <a href="/" className="brand-mark">
          House of Priya
        </a>
        <nav className="desktop-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a href="/" key={item}>
              {item}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a href="/">Search</a>
          <a href="/">Account</a>
          <a href="/">Bag (2)</a>
        </div>
      </div>
    </header>
  );
}
