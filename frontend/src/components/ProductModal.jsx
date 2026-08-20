import { useState } from 'react'

const SIZES = ["S", "M", "L", "XL"]

export default function ProductModal({ product, onClose, onAddToCart, onChatWithOwner }) {
  const [size, setSize] = useState("M")

  if (!product) return null

  return (
    <div className="modal-overlay open" onClick={onClose}>
      <div className="modal-wrap" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <div className="modal">
          <div className="modal-img" style={{ background: `linear-gradient(150deg, ${product.gradient1}, ${product.gradient2})` }}></div>
          <div className="modal-info">
            <div className="pboutique">{product.boutiqueName}</div>
            <h2>{product.name}</h2>
            <div className="mprice">
              ₹{product.price.toLocaleString('en-IN')}{' '}
              {product.mrp ? (
                <span style={{ textDecoration: 'line-through', opacity: 0.4, fontWeight: 400, fontSize: 15 }}>
                  ₹{product.mrp.toLocaleString('en-IN')}
                </span>
              ) : null}
            </div>
            <p className="desc">{product.description}</p>
            <div className="size-row">
              {SIZES.map(s => (
                <button
                  key={s}
                  className={`size-chip ${s === size ? 'active' : ''}`}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="modal-actions">
              <button className="btn-primary" onClick={() => { onAddToCart(product, size); onClose() }}>
                Add to cart
              </button>
              <button className="btn-outline" onClick={() => { onClose(); onChatWithOwner(product.boutiqueId, product.boutiqueName) }}>
                Chat with owner
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
