import { useState } from 'react';
import { ShoppingBag, Plus, Minus, Trash2, ArrowUpRight, Footprints, Menu } from 'lucide-react';

const shoes = [
  {
    id: 1, name: "Campus Men's Sneakers", category: "Everyday essential",
    price: 50, color: "Sand / Cream", tag: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 2, name: "Campus OG-03 Sneakers", category: "Street collection",
    price: 75, color: "White / Coral", tag: "NEW DROP",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 3, name: "Retro Runner Pro", category: "Performance",
    price: 89, color: "Grey / Blue", tag: "POPULAR",
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 4, name: "Cloud Street Low", category: "Daily comfort",
    price: 65, color: "White / Black", tag: "COMFORT PICK",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85"
  }
];

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (shoe) => {
    setCart(current => {
      const found = current.find(item => item.id === shoe.id);
      if (found) {
        return current.map(item =>
          item.id === shoe.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { ...shoe, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(current => current
      .map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
      .filter(item => item.quantity > 0)
    );
  };

  const deleteFromCart = (id) => {
    setCart(current => current.filter(item => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark"><Footprints size={21}/></span>stride<span className="brand-dot">.</span></a>
        <nav className="nav-links">
          <a href="#home">Home</a><a href="#products">Categories</a><a href="#about">About Us</a>
        </nav>
        <a className="cart-pill" href="#cart"><ShoppingBag size={17}/><span>Cart</span><b>{itemCount}</b></a>
        <button className="mobile-menu" aria-label="Menu"><Menu size={22}/></button>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <p className="kicker">FIND YOUR OWN STRIDE</p>
            <h1>Step into<br/><em>something</em> better.</h1>
            <p className="hero-text">Fresh silhouettes, everyday comfort, and sneakers made to move with you.</p>
            <a className="primary-btn" href="#products">Explore collection <ArrowUpRight size={18}/></a>
          </div>
          <div className="hero-art">
            <div className="hero-circle"></div>
            <img src={shoes[0].image} alt="Featured red sneaker" />
            <span className="hero-note">MADE TO<br/>MOVE ↗</span>
          </div>
          <div className="hero-bottom"><span>01 / 04</span><span>NEW SEASON — 2026</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="shop-section" id="products">
          <div className="section-heading">
            <div><p className="kicker">THE COLLECTION</p><h2>Find your pair.</h2></div>
            <p className="section-subtitle">A little personality in every step.<br/>Pick a pair and make it yours.</p>
          </div>
          <div className="content-grid">
            <div className="products-area">
              <div className="collection-bar"><span>ALL SNEAKERS <b>04</b></span><span>CURATED FOR EVERYDAY ↗</span></div>
              <div className="product-grid">
                {shoes.map((shoe, index) => (
                  <article className="product-card" key={shoe.id}>
                    <div className={`product-image image-${index}`}>
                      <span className="tag">{shoe.tag}</span>
                      <img src={shoe.image} alt={shoe.name} />
                      <button className="quick-add" onClick={() => addToCart(shoe)} aria-label={`Add ${shoe.name} to cart`}><Plus size={19}/></button>
                    </div>
                    <div className="product-info">
                      <div><p className="product-category">{shoe.category}</p><h3>{shoe.name}</h3><p className="product-color">{shoe.color}</p></div>
                      <strong>${shoe.price.toFixed(2)}</strong>
                    </div>
                    <button className="add-button" onClick={() => addToCart(shoe)}>Add to cart <Plus size={15}/></button>
                  </article>
                ))}
              </div>
            </div>

            <aside className="cart-panel" id="cart">
              <div className="cart-title">
                <div><p className="kicker">YOUR SELECTION</p><h2>Shopping bag <span>({itemCount})</span></h2></div>
                <ShoppingBag size={22}/>
              </div>
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <div className="empty-icon"><ShoppingBag size={27}/></div>
                  <h3>Your bag is taking a break.</h3>
                  <p>Add a pair you love and it will show up here.</p>
                  <a href="#products">Explore sneakers <ArrowUpRight size={15}/></a>
                </div>
              ) : (
                <div className="cart-items">
                  {cart.map(item => (
                    <div className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name}/>
                      <div className="cart-item-info"><h4>{item.name}</h4><p>${item.price.toFixed(2)} each</p>
                        <div className="quantity-control">
                          <button onClick={() => removeFromCart(item.id)} aria-label="Decrease quantity"><Minus size={13}/></button>
                          <span>{item.quantity}</span>
                          <button onClick={() => addToCart(item)} aria-label="Increase quantity"><Plus size={13}/></button>
                        </div>
                      </div>
                      <div className="cart-item-end"><strong>${(item.price * item.quantity).toFixed(2)}</strong><button className="remove-btn" onClick={() => deleteFromCart(item.id)} aria-label="Remove item"><Trash2 size={15}/></button></div>
                    </div>
                  ))}
                </div>
              )}
              <div className="cart-summary">
                <div><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div>
                <div><span>Shipping</span><strong>{cart.length ? 'FREE' : '$0.00'}</strong></div>
                <div className="total-row"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
                <button className="checkout-btn" disabled={!cart.length} onClick={() => alert('Demo checkout — your cart total is $' + total.toFixed(2))}>Continue to checkout <ArrowUpRight size={17}/></button>
                <p className="secure-note">✳ Secure checkout · Free shipping on all orders</p>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <footer id="about"><a className="brand" href="#home">stride<span className="brand-dot">.</span></a><span>GOOD SHOES. GOOD MOOD.</span><span>© 2026 STRIDE STUDIO</span></footer>
    </div>
  );
}

export default App;
