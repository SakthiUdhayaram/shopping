const CATEGORIES = ["All", "Sarees", "Kurta sets", "Kurtis", "Lehengas"]

export default function ProductGrid({ products, loading, activeCategory, onCategoryChange, onOpenProduct, onQuickAdd }) {
  return (
    <section id="products">
      <div className="section-head">
        <h2>New arrivals</h2>
      </div>
      <div className="filter-row">
        {CATEGORIES.map(c => (
          <button
            key={c}
            className={`filter-chip ${c === activeCategory ? 'active' : ''}`}
            onClick={() => onCategoryChange(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-state">Loading products…</div>
      ) : (
        <div className="product-grid">
          {products.map(p => (
            <div className="product-card" key={p.id} onClick={() => onOpenProduct(p)}>
              <div className="product-img" style={{ background: `linear-gradient(150deg, ${p.gradient1}, ${p.gradient2})` }}></div>
              <div className="product-info">
                <div className="product-boutique">{p.boutiqueName}</div>
                <div className="product-name">{p.name}</div>
                <div className="product-price">
                  {p.mrp ? <s>₹{p.mrp.toLocaleString('en-IN')}</s> : null}
                  ₹{p.price.toLocaleString('en-IN')}
                </div>
                <button
                  className="add-cart-btn"
                  onClick={(e) => { e.stopPropagation(); onQuickAdd(p) }}
                >
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
