import { useState } from 'react'
import { api } from '../api'

export default function CheckoutPanel({ open, cartItems, onClose, onOrderComplete }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '', pincode: '' })
  const [paymentMethod, setPaymentMethod] = useState('UPI')
  const [error, setError] = useState('')
  const [placing, setPlacing] = useState(false)
  const [orderResult, setOrderResult] = useState(null)

  const subtotal = cartItems.reduce((s, c) => s + c.price * c.qty, 0)
  const delivery = subtotal > 3000 || subtotal === 0 ? 0 : 99
  const total = subtotal + delivery

  function updateField(key, value) {
    setForm(f => ({ ...f, [key]: value }))
  }

  function handleContinue() {
    const { name, phone, address, city, pincode } = form
    if (!name || !phone || !address || !city || !pincode) {
      setError('Fill in all fields to continue.')
      return
    }
    if (!/^\d{10}$/.test(phone)) {
      setError('Enter a valid 10-digit phone number.')
      return
    }
    setError('')
    setStep(2)
  }

  async function handlePlaceOrder() {
    setPlacing(true)
    try {
      const result = await api.placeOrder({
        name: form.name,
        phone: form.phone,
        address: form.address,
        city: form.city,
        pincode: form.pincode,
        paymentMethod
      })
      setOrderResult(result)
      setStep(3)
      onOrderComplete()
    } catch (e) {
      setError('Could not place order. Please try again.')
    } finally {
      setPlacing(false)
    }
  }

  function handleDone() {
    setStep(1)
    setForm({ name: '', phone: '', address: '', city: '', pincode: '' })
    setOrderResult(null)
    onClose()
  }

  const paymentOptions = ['UPI', 'Credit / debit card', 'Cash on delivery']

  return (
    <div className={`overlay ${open ? 'open' : ''}`}>
      <div className="panel">
        <div className="panel-head">
          <h3>{step === 3 ? 'Order confirmed' : step === 2 ? 'Payment method' : 'Shipping details'}</h3>
          <button className="close-btn" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="panel-body">
          <div className="checkout-steps">
            <div className={`step-dot ${step >= 1 ? 'done' : ''}`}></div>
            <div className={`step-dot ${step >= 2 ? 'done' : ''}`}></div>
            <div className={`step-dot ${step >= 3 ? 'done' : ''}`}></div>
          </div>

          {step === 1 && (
            <>
              <div className="form-group">
                <label>Full name</label>
                <input placeholder="Your name" value={form.name} onChange={e => updateField('name', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Phone number</label>
                <input placeholder="10-digit number" value={form.phone} onChange={e => updateField('phone', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input placeholder="Street, area" value={form.address} onChange={e => updateField('address', e.target.value)} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input placeholder="City" value={form.city} onChange={e => updateField('city', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Pincode</label>
                  <input placeholder="Pincode" value={form.pincode} onChange={e => updateField('pincode', e.target.value)} />
                </div>
              </div>
              {error && <div className="error-text">{error}</div>}
              <button className="checkout-btn" onClick={handleContinue}>Continue to payment</button>
            </>
          )}

          {step === 2 && (
            <>
              {paymentOptions.map(opt => (
                <div
                  key={opt}
                  className={`pay-option ${paymentMethod === opt ? 'active' : ''}`}
                  onClick={() => setPaymentMethod(opt)}
                >
                  <input type="radio" name="pay" checked={paymentMethod === opt} readOnly />
                  {opt}
                </div>
              ))}
              <div className="summary-row" style={{ marginTop: 20 }}><span>Subtotal</span><span>₹{subtotal.toLocaleString('en-IN')}</span></div>
              <div className="summary-row"><span>Delivery</span><span>{delivery === 0 ? 'Free' : `₹${delivery}`}</span></div>
              <div className="summary-row total"><span>Total</span><span>₹{total.toLocaleString('en-IN')}</span></div>
              {error && <div className="error-text">{error}</div>}
              <button className="checkout-btn" onClick={handlePlaceOrder} disabled={placing}>
                {placing ? 'Placing order…' : `Place order — ₹${total.toLocaleString('en-IN')}`}
              </button>
            </>
          )}

          {step === 3 && orderResult && (
            <div className="order-success">
              <div className="success-icon">✓</div>
              <h2 style={{ fontSize: 19, marginBottom: 8 }}>Order placed</h2>
              <p style={{ fontSize: 13.5, opacity: 0.7, marginBottom: 20 }}>
                Order #{orderResult.orderId} · Confirmation sent to your phone.<br />
                Expected delivery in 4-6 business days.
              </p>
              <button className="checkout-btn" onClick={handleDone}>Done</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
