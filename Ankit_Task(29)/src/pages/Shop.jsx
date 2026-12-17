import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { products } from '../data.js';
import { useCart } from '../context/CartContext.jsx';

export default function Shop() {
  const { cartItems, total, addToCart, decreaseQuantity, removeFromCart, itemCount } = useCart();

  return (
    <main>
      <section className="hero" id="story">
        <div className="hero-copy">
          <span className="eyebrow">THE EVERYDAY ICONS — VOL. 01</span>
          <h1>Find your<br /><em>next favourite.</em></h1>
          <p>Good shoes take you good places. Discover thoughtfully selected sneakers that bring comfort and character to every step.</p>
          <a href="#collection" className="hero-button">Explore collection <span>↘</span></a>
          <div className="hero-note"><span className="note-line"></span> DESIGNED FOR THE EVERYDAY</div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&q=90" alt="Red and white sneaker" />
          <div className="hero-stamp">STEP<br />INTO<br /><b>STYLE.</b></div>
          <span className="hero-caption">NEW SEASON / 2026</span>
        </div>
      </section>

      <section className="shop-area" id="collection">
        <div className="section-intro">
          <div><span className="eyebrow">CURATED FOR YOU</span><h2>The sneaker edit<span>.</span></h2></div>
          <p>Everyday favourites. Standout details.<br />Find the pair that feels like you.</p>
        </div>

        <div className="shop-layout">
          <div className="products-grid">
            {products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
          </div>

          <aside className="cart-panel">
            <div className="cart-panel-head"><span className="eyebrow">YOUR SELECTION</span><h2>Shopping bag <span>({itemCount})</span></h2></div>
            {cartItems.length === 0 ? (
              <div className="empty-cart"><div className="empty-bag">▱</div><h3>Your bag is taking a breather.</h3><p>Add a pair from the collection and it will show up here.</p></div>
            ) : (
              <div className="cart-list">
                {cartItems.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-details">
                      <h3>{item.name}</h3><strong>${(item.price * item.quantity).toFixed(2)}</strong>
                      <div className="quantity-control">
                        <button onClick={() => decreaseQuantity(item.id)} aria-label={`Decrease ${item.name}`}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => addToCart(item)} aria-label={`Increase ${item.name}`}>＋</button>
                        <button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="cart-total"><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div>
            <p className="shipping-note">Shipping and taxes calculated at checkout.</p>
            <Link to="/payment" className={`checkout-button ${!cartItems.length ? 'disabled' : ''}`} onClick={(e) => !cartItems.length && e.preventDefault()}>
              Proceed to payment <span>→</span>
            </Link>
            <p className="secure-note">◇ &nbsp; Secure checkout experience</p>
          </aside>
        </div>
      </section>
      <section className="promise-strip">
        <div><span>01</span><strong>Made to move</strong><small>Comfort in every step</small></div>
        <div><span>02</span><strong>Easy returns</strong><small>Shop with confidence</small></div>
        <div><span>03</span><strong>Good choices</strong><small>Pairs worth keeping</small></div>
      </section>
    </main>
  );
}