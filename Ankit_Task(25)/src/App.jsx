import React, { useState } from "react";

const shoes = [
  {
    id: 1,
    name: "Campus Men's Sneakers",
    price: 50,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 2,
    name: "Campus Men's OG-03 Sneakers",
    price: 75,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 3,
    name: "Nike Running Shoes",
    price: 90,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500"
  },
  {
    id: 4,
    name: "White Casual Sneakers",
    price: 70,
    image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=500"
  },
  {
    id: 5,
    name: "Classic Sports Shoes",
    price: 85,
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500"
  },
  {
    id: 6,
    name: "Premium Running Shoes",
    price: 100,
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=500"
  }
];

function App() {
  const [cart, setCart] = useState([]);

  // Add shoe to cart
  const addToCart = (shoe) => {
    const existingItem = cart.find((item) => item.id === shoe.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === shoe.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...shoe, quantity: 1 }]);
    }
  };

  // Remove one quantity
  const removeFromCart = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Calculate total amount
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={styles.app}>

      {/* Navbar */}
      <nav style={styles.navbar}>
        <h2>👟 ShoeStore</h2>

        <div style={styles.navLinks}>
          <a href="#home">Home</a>
          <a href="#products">Categories</a>
          <a href="#cart">Cart ({cart.reduce((s, i) => s + i.quantity, 0)})</a>
        </div>
      </nav>

      {/* Main Section */}
      <div style={styles.container} id="home">

        {/* Products Section */}
        <section style={styles.productsSection} id="products">
          <h2>Explore Our Collection</h2>
          <p style={styles.subtitle}>
            Find the perfect shoes for your style.
          </p>

          <div style={styles.productGrid}>
            {shoes.map((shoe) => (
              <div style={styles.productCard} key={shoe.id}>

                <img
                  src={shoe.image}
                  alt={shoe.name}
                  style={styles.productImage}
                />

                <h3>{shoe.name}</h3>

                <p style={styles.price}>${shoe.price}</p>

                <button
                  style={styles.addButton}
                  onClick={() => addToCart(shoe)}
                >
                  Add to Cart +
                </button>

              </div>
            ))}
          </div>
        </section>

        {/* Shopping Cart */}
        <aside style={styles.cartSection} id="cart">
          <h2>🛒 Shopping Cart</h2>

          {cart.length === 0 ? (
            <div style={styles.emptyCart}>
              <h1>🛍️</h1>
              <p>Your cart is empty!</p>
              <small>Add some shoes to get started.</small>
            </div>
          ) : (
            cart.map((item) => (
              <div style={styles.cartItem} key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                  style={styles.cartImage}
                />

                <div style={styles.cartDetails}>
                  <h4>{item.name}</h4>

                  <p>${item.price} × {item.quantity}</p>

                  <div style={styles.quantityControls}>
                    <button
                      onClick={() => removeFromCart(item.id)}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => addToCart(item)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <strong>
                  ${(item.price * item.quantity).toFixed(2)}
                </strong>

              </div>
            ))
          )}

          <hr style={{ margin: "20px 0" }} />

          <div style={styles.total}>
            <h3>Total:</h3>
            <h3>${total.toFixed(2)}</h3>
          </div>

          <button
            style={{
              ...styles.checkoutButton,
              opacity: cart.length === 0 ? 0.5 : 1
            }}
            disabled={cart.length === 0}
            onClick={() => alert("Thank you for shopping with us!")}
          >
            Proceed to Checkout
          </button>

        </aside>

      </div>
    </div>
  );
}

// Inline CSS
const styles = {
  app: {
    minHeight: "100vh",
    background: "#f5f5f5",
    fontFamily: "Arial, sans-serif"
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 6%",
    background: "#ffffff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    flexWrap: "wrap",
    gap: "15px"
  },

  navLinks: {
    display: "flex",
    gap: "25px",
    flexWrap: "wrap"
  },

  container: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "30px",
    padding: "40px 6%",
    alignItems: "start"
  },

  productsSection: {
    minWidth: 0
  },

  subtitle: {
    color: "#777",
    marginBottom: "25px"
  },

  productGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: "22px"
  },

  productCard: {
    background: "#fff",
    borderRadius: "12px",
    padding: "15px",
    textAlign: "center",
    boxShadow: "0 3px 12px rgba(0,0,0,0.07)"
  },

  productImage: {
    width: "100%",
    height: "160px",
    objectFit: "contain",
    borderRadius: "8px"
  },

  price: {
    color: "#6c4de6",
    fontWeight: "bold",
    fontSize: "18px"
  },

  addButton: {
    background: "#292d32",
    color: "#fff",
    border: "none",
    padding: "11px 18px",
    borderRadius: "6px",
    cursor: "pointer",
    width: "100%"
  },

  cartSection: {
    background: "#fff",
    padding: "22px",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.07)"
  },

  emptyCart: {
    textAlign: "center",
    padding: "35px 10px",
    color: "#777"
  },

  cartItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginTop: "20px",
    paddingBottom: "15px",
    borderBottom: "1px solid #eee",
    fontSize: "12px"
  },

  cartImage: {
    width: "65px",
    height: "65px",
    objectFit: "contain"
  },

  cartDetails: {
    flex: 1
  },

  quantityControls: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginTop: "8px"
  },

  total: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "15px"
  },

  checkoutButton: {
    width: "100%",
    background: "#292d32",
    color: "#fff",
    border: "none",
    padding: "14px",
    borderRadius: "7px",
    marginTop: "15px",
    cursor: "pointer"
  }
};

export default App;