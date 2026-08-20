import { useEffect, useState } from 'react'
import { api } from './api'
import Header from './components/Header'
import Hero from './components/Hero'
import BoutiqueRow from './components/BoutiqueRow'
import ProductGrid from './components/ProductGrid'
import ProductModal from './components/ProductModal'
import CartPanel from './components/CartPanel'
import ChatPanel from './components/ChatPanel'
import CheckoutPanel from './components/CheckoutPanel'

export default function App() {
  const [boutiques, setBoutiques] = useState([])
  const [products, setProducts] = useState([])
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [activeCategory, setActiveCategory] = useState('All')

  const [cartItems, setCartItems] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)

  const [cartOpen, setCartOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [activeChatBoutique, setActiveChatBoutique] = useState(null)

  useEffect(() => {
    api.getBoutiques().then(setBoutiques).catch(() => setBoutiques([]))
    api.getCart().then(setCartItems).catch(() => setCartItems([]))
  }, [])

  useEffect(() => {
    setLoadingProducts(true)
    api.getProducts(activeCategory)
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoadingProducts(false))
  }, [activeCategory])

  async function refreshCart() {
    const items = await api.getCart()
    setCartItems(items)
  }

  async function handleAddToCart(product, size) {
    const items = await api.addToCart(product.id, size)
    setCartItems(items)
  }

  async function handleQuickAdd(product) {
    await handleAddToCart(product, 'M')
  }

  async function handleChangeQty(id, delta) {
    const items = await api.updateCartQty(id, delta)
    setCartItems(items)
  }

  async function handleRemove(id) {
    const items = await api.removeCartItem(id)
    setCartItems(items)
  }

  function handleOpenChat(boutiqueId, boutiqueName) {
    setActiveChatBoutique({ id: boutiqueId, name: boutiqueName })
    setChatOpen(true)
  }

  function handleCheckout() {
    setCartOpen(false)
    setCheckoutOpen(true)
  }

  const cartCount = cartItems.reduce((s, c) => s + c.qty, 0)

  return (
    <>
      <div className="staging-banner">🧪 <b>Staging build</b> — React + Java + SQLite test environment.</div>

      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />
      <Hero />
      <BoutiqueRow boutiques={boutiques} />
      <ProductGrid
        products={products}
        loading={loadingProducts}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        onOpenProduct={setSelectedProduct}
        onQuickAdd={handleQuickAdd}
      />

      <footer>
        <div className="footer-wrap">
          <div className="footer-col" style={{ maxWidth: 280 }}>
            <h4>MangaiMart</h4>
            <p>A staging build for testing the boutique marketplace flow — browsing, chat and checkout.</p>
          </div>
          <div className="footer-col">
            <h4>Shop</h4>
            <a href="#">Sarees</a>
            <a href="#">Kurta sets</a>
            <a href="#">Lehengas</a>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <a href="#">Track order</a>
            <a href="#">Returns</a>
            <a href="#">Contact</a>
          </div>
        </div>
        <div className="footer-bottom">Test environment · not for real transactions</div>
      </footer>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onChatWithOwner={handleOpenChat}
      />

      <CartPanel
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onChangeQty={handleChangeQty}
        onRemove={handleRemove}
        onCheckout={handleCheckout}
      />

      <ChatPanel
        open={chatOpen}
        boutiqueId={activeChatBoutique?.id}
        boutiqueName={activeChatBoutique?.name}
        onClose={() => setChatOpen(false)}
      />

      <CheckoutPanel
        open={checkoutOpen}
        cartItems={cartItems}
        onClose={() => setCheckoutOpen(false)}
        onOrderComplete={refreshCart}
      />
    </>
  )
}
