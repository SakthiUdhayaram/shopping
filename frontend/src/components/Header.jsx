export default function Header({ cartCount, onOpenCart }) {
  return (
    <header>
      <div className="nav-wrap">
        <div className="logo">Mangai<span>Mart</span></div>
        <nav>
          <a href="#">Boutiques</a>
          <a href="#">Sarees</a>
          <a href="#">Kurta sets</a>
          <a href="#">Lehengas</a>
          <a href="#">Sale</a>
        </nav>
        <div className="search-box">
          <span style={{ opacity: 0.5 }}>⌕</span>
          <input type="text" placeholder="Search sarees, kurtas, boutiques..." />
        </div>
        <div className="header-icons">
          <button className="icon-btn" aria-label="Wishlist">♡</button>
          <button className="icon-btn" onClick={onOpenCart} aria-label="Cart">
            🛍
            <span className="badge">{cartCount}</span>
          </button>
          <button className="login-btn">Sign in</button>
        </div>
      </div>
    </header>
  )
}
