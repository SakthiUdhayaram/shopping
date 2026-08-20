const BASE = '/api'

function getSessionId() {
  let id = localStorage.getItem('mm_session_id')
  if (!id) {
    id = 'sess_' + Math.random().toString(36).slice(2) + Date.now().toString(36)
    localStorage.setItem('mm_session_id', id)
  }
  return id
}

async function request(path, options = {}) {
  const sep = path.includes('?') ? '&' : '?'
  const res = await fetch(`${BASE}${path}${sep}sessionId=${getSessionId()}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || `Request failed: ${res.status}`)
  }
  return res.json()
}

export const api = {
  getBoutiques: () => request('/boutiques'),
  getProducts: (category) => request(`/products${category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : ''}`),
  getProduct: (id) => request(`/products/${id}`),

  getCart: () => request('/cart'),
  addToCart: (productId, size) => request('/cart', { method: 'POST', body: JSON.stringify({ productId, size }) }),
  updateCartQty: (id, delta) => request(`/cart/${id}`, { method: 'PUT', body: JSON.stringify({ delta }) }),
  removeCartItem: (id) => request(`/cart/${id}`, { method: 'DELETE' }),

  getChatHistory: (boutiqueId) => request(`/chat/${boutiqueId}`),
  sendChatMessage: (boutiqueId, text) => request(`/chat/${boutiqueId}`, { method: 'POST', body: JSON.stringify({ text }) }),

  placeOrder: (orderData) => request('/orders', { method: 'POST', body: JSON.stringify(orderData) })
}
