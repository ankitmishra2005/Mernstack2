import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Navbar() {
  const { itemCount } = useCart();
  return (
    <header className="navbar">
      <Link to="/" className="brand"><span className="brand-icon">S.</span><span>SOLE <b>& FORM</b></span></Link>
      <nav>
        <NavLink to="/">Shop</NavLink>
        <a href="#collection">Collections</a>
        <a href="#story">Our Story</a>
      </nav>
      <Link to="/payment" className="nav-cart" aria-label="Open cart">
        <span className="bag-icon">▱</span> Cart <span className="cart-count">{itemCount}</span>
      </Link>
    </header>
  );
}