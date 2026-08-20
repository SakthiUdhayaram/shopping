export default function CartPanel({ open, items, onClose, onChangeQty, onRemove, onCheckout }) {
  const subtotal = items.reduce((s, c) => s + c.price * c.qty, 0)
  const delivery = subtotal > 3000 || subtotal === 0 ? 0 : 99
  const total = subtotal + delivery

  return (
    <div className={`overlay ${open ? 'open' : ''}`}>
      <div className="panel">
        <div className="panel-head">
          <h3>Your cart</h3>
          <button className="close-btn" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="panel-body">
          {items.length === 0 ? (
            <div className="empty-state">Your cart is empty.<br />Browse boutiques to find something you like.</div>
          ) : (
            items.map(c => (
              <div className="cart-item" key={c.id}>
                <div className="cart-thumb" style={{ background: `linear-gradient(150deg, ${c.gradient1}, ${c.gradient2})` }}></div>
                <div className="cart-item-info">
                  <div className="pname">{c.name}</div>
                  <div className="pboutique">{c.boutiqueName} · Size {c.size}</div>
                  <div className="qty-row">
                    <button className="qty-btn" onClick={() => onChangeQty(c.id, -1)}>−</button>
                    <span>{c.qty}</span>
                    <button className="qty-btn" onClick={() => onChangeQty(c.id, 1)}>+</button>
                    <span className="remove-link" onClick={() => onRemove(c.id)}>Remove</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="cart-summary">
            <div className="summary-row"><span>Subtotal</span><span>₹{subtotal.toLocaleString('en-IN')}</span></div>
            <div className="summary-row"><span>Delivery</span><span>{delivery === 0 ? 'Free' : `₹${delivery}`}</span></div>
            <div className="summary-row total"><span>Total</span><span>₹{total.toLocaleString('en-IN')}</span></div>
            <button className="checkout-btn" onClick={onCheckout}>Proceed to checkout</button>
          </div>
        )}
      </div>
    </div>
  )
}
