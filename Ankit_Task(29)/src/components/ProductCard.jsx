import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ product, index }) {
  const { addToCart, cartItems } = useCart();
  const quantity = cartItems.find((item) => item.id === product.id)?.quantity || 0;

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <span className="product-index">0{index + 1}</span>
        <img src={product.image} alt={product.name} />
        {quantity > 0 && <span className="in-cart">{quantity} IN BAG</span>}
      </div>
      <div className="product-info">
        <span className="category">{product.category}</span>
        <div className="product-title-row">
          <h3>{product.name}</h3>
          <strong>${product.price.toFixed(2)}</strong>
        </div>
        <p>{product.description}</p>
        <button className="add-button" onClick={() => addToCart(product)}>
          {quantity ? 'Add another' : 'Add to cart'} <span>＋</span>
        </button>
      </div>
    </article>
  );
}