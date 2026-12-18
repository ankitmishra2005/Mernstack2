import React, { createContext, useContext, useState } from "react";
import "./index.css";

// Task 28: Context API shares cart state between the store and payment page.
const CartContext = createContext(null);

const products = [
  { id: 1, name: "White Casual Sneaker", price: 70, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85" },
  { id: 2, name: "Classic Court Trainer", price: 85, image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=800&q=85" },
  { id: 3, name: "Air Flex Runner", price: 92, image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=85" },
  { id: 4, name: "Retro Sport Low", price: 78, image: "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=800&q=85" }
];

const money = (n) => `$${n.toFixed(2)}`;

function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((old) => {
      const found = old.find((item) => item.id === product.id);
      return found
        ? old.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...old, { ...product, quantity: 1 }];
    });
  };

  const decreaseQuantity = (id) => {
    setCartItems((old) => old
      .map((item) => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
      .filter((item) => item.quantity > 0));
  };

  const removeFromCart = (id) => setCartItems((old) => old.filter((item) => item.id !== id));
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, decreaseQuantity, removeFromCart, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}

function Header({ setPage }) {
  const { count } = useCart();
  return (
    <header className="site-header">
      <a className="brand" href="#home" onClick={() => setPage("shop")}>
        <span className="brand-mark">S</span><span>solemate<span className="brand-dot">.</span></span>
      </a>
      <nav className="main-nav">
        <button className="nav-button active" onClick={() => setPage("shop")}>Home</button>
        <button className="nav-button" onClick={() => setPage("shop")}>Categories</button>
        <button className="nav-button" onClick={() => setPage("shop")}>About Us</button>
      </nav>
      <button className="header-cart" onClick={() => setPage("payment")}>Cart <b>{count}</b></button>
    </header>
  );
}

function CartPanel({ onProceed }) {
  const { cartItems, addToCart, decreaseQuantity, removeFromCart, total } = useCart();
  return (
    <aside className="cart-panel">
      <div className="cart-title-row">
        <div><p className="eyebrow">YOUR SELECTION</p><h2>Shopping Cart<span>.</span></h2></div>
        <span className="cart-count">{cartItems.reduce((n, item) => n + item.quantity, 0)}</span>
      </div>
      {cartItems.length === 0 ? (
        <div className="empty-cart"><div className="empty-bag">🛍</div><h3>Your cart is empty</h3><p>Add your favourite shoes to continue.</p></div>
      ) : (
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <h3>{item.name}</h3><p>{money(item.price)} each</p>
                <div className="quantity-control">
                  <button onClick={() => decreaseQuantity(item.id)} aria-label="Decrease quantity">−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => addToCart(item)} aria-label="Increase quantity">+</button>
                </div>
              </div>
              <div className="cart-item-end">
                <strong>{money(item.price * item.quantity)}</strong>
                <button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="cart-summary">
        <div className="summary-total"><span>Total Amount</span><strong>{money(total)}</strong></div>
        <button className="checkout-button" disabled={!cartItems.length} onClick={onProceed}>Proceed to Payment <span>↗</span></button>
      </div>
    </aside>
  );
}

function StorePage({ onProceed }) {
  const { addToCart } = useCart();
  return (
    <main className="shop-layout">
      <section className="products-section">
        <div className="section-heading"><div><p className="eyebrow">STEP INTO YOUR STYLE</p><h2>Explore Our Shoes<span>.</span></h2></div></div>
        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={product.id}>
              <div className={`product-image ${["rose", "sand", "blue", "mint"][index]}`}>
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-info">
                <div><p className="product-category">Shoe collection</p><h3>{product.name}</h3></div>
                <strong className="product-price">{money(product.price)}</strong>
              </div>
              <button className="add-button" onClick={() => addToCart(product)}>Add to Cart <span>+</span></button>
            </article>
          ))}
        </div>
      </section>
      <CartPanel onProceed={onProceed} />
    </main>
  );
}

function PaymentPage({ onBack }) {
  const { cartItems, total } = useCart();
  const [form, setForm] = useState({ name: "", email: "", card: "", expiry: "", cvv: "" });
  const [message, setMessage] = useState("");

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    if (!cartItems.length) {
      setMessage("Your cart is empty. Please return to shopping and add a product.");
      return;
    }
    setMessage(`Thank you, ${form.name}! This is a demo checkout. No payment was processed.`);
  };

  return (
    <main className="payment-layout">
      <section className="payment-card">
        <button className="back-button" onClick={onBack}>← Back to shopping</button>
        <p className="eyebrow">CHECKOUT</p>
        <h1>Payment Details<span>.</span></h1>
        <p className="payment-intro">Review your order and complete this sample checkout.</p>

        <div className="payment-order">
          <h2>Your Order</h2>
          {cartItems.length === 0 ? <p className="muted">Your cart is empty.</p> : cartItems.map((item) => (
            <div className="order-line" key={item.id}>
              <span>{item.name} × {item.quantity}</span><strong>{money(item.price * item.quantity)}</strong>
            </div>
          ))}
          <div className="order-total"><span>Total</span><strong>{money(total)}</strong></div>
        </div>

        <form className="payment-form" onSubmit={submit}>
          <label>Full Name<input name="name" value={form.name} onChange={update} placeholder="Enter your full name" required /></label>
          <label>Email Address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required /></label>
          <label>Credit Card Number<input name="card" value={form.card} onChange={update} placeholder="Demo only — do not enter real card details" required /></label>
          <div className="payment-fields-row">
            <label>Expiry Date<input name="expiry" value={form.expiry} onChange={update} placeholder="MM/YY" required /></label>
            <label>CVV<input name="cvv" value={form.cvv} onChange={update} placeholder="123" required /></label>
          </div>
          <button className="checkout-button" type="submit">Confirm Demo Payment · {money(total)}</button>
          <p className="demo-warning">Demo only: no real payment is taken. Do not enter actual card details.</p>
          {message && <p className="payment-message" role="status">{message}</p>}
        </form>
      </section>
    </main>
  );
}

function AppContent() {
  const [page, setPage] = useState("shop");
  return (
    <div className="app-shell">
      <Header setPage={setPage} />
      {page === "shop" ? <StorePage onProceed={() => setPage("payment")} /> : <PaymentPage onBack={() => setPage("shop")} />}
      <footer className="site-footer">
        <a className="brand footer-brand" href="#home" onClick={() => setPage("shop")}><span className="brand-mark">S</span><span>solemate<span className="brand-dot">.</span></span></a>
        <p>React Context API · Shopping cart demo</p><span>© 2026 Solemate</span>
      </footer>
    </div>
  );
}

export default function App() {
  return <CartProvider><AppContent /></CartProvider>;
}
