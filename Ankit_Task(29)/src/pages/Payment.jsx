import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Payment() {
  const { cartItems, total, itemCount, clearCart } = useCart();
  const [name, setName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  function handlePayment(event) {
    event.preventDefault();
    if (!cartItems.length) {
      setMessage('Your shopping bag is empty. Add a product before checkout.');
      return;
    }
    // This is a front-end assignment demo. Never transmit or store real card details here.
    setMessage('Demo order placed successfully! No payment was processed.');
    clearCart();
  }

  return (
    <main className="payment-page">
      <div className="checkout-heading">
        <span className="eyebrow">ALMOST YOURS</span>
        <h1>Checkout<span>.</span></h1>
        <p>Review your selection and complete the demo checkout.</p>
      </div>
      <div className="checkout-layout">
        <section className="payment-form-card">
          <Link to="/" className="back-to-shop">← Back to shopping</Link>
          <div className="form-heading"><span className="step-number">01</span><div><h2>Payment details</h2><p>Enter sample details to test the checkout interface.</p></div></div>
          <form onSubmit={handlePayment}>
            <label htmlFor="card-name">Name on card</label>
            <input id="card-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" required />
            <label htmlFor="card-number">Card number</label>
            <input id="card-number" inputMode="numeric" autoComplete="off" maxLength="19" value={cardNumber} onChange={(e) => setCardNumber(e.target.value.replace(/[^0-9 ]/g, '').slice(0, 19))} placeholder="1234 5678 9012 3456" required />
            <div className="input-row">
              <div><label htmlFor="expiry">Expiry date</label><input id="expiry" placeholder="MM/YY" maxLength="5" value={expiry} onChange={(e) => setExpiry(e.target.value)} required /></div>
              <div><label htmlFor="cvv">CVV</label><input id="cvv" inputMode="numeric" autoComplete="off" maxLength="4" placeholder="•••" value={cvv} onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))} required /></div>
            </div>
            <p className="demo-warning">Demo only: use fictional card details. This project does not connect to a payment gateway or process real payments.</p>
            <button type="submit" className="pay-button" disabled={!cartItems.length}>Place demo order <span>→</span></button>
          </form>
          {message && <div className="payment-message" role="status">{message}</div>}
          {message.startsWith('Demo order') && <button className="continue-button" onClick={() => navigate('/')}>Continue shopping</button>}
        </section>

        <aside className="order-summary">
          <span className="eyebrow">YOUR ORDER</span><h2>Order summary <span>({itemCount})</span></h2>
          {cartItems.length === 0 ? <div className="summary-empty">No items in your bag yet.<br /><Link to="/">Return to the shop →</Link></div> : cartItems.map((item) => (
            <div className="summary-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div><h3>{item.name}</h3><p>Qty: {item.quantity}</p></div>
              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </div>
          ))}
          <div className="summary-line"><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div>
          <div className="summary-line"><span>Shipping</span><strong>{cartItems.length ? 'Free' : '$0.00'}</strong></div>
          <div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
          <p className="summary-foot">A good pair is just a few steps away.</p>
        </aside>
      </div>
    </main>
  );
}