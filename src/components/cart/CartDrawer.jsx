import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import useCart from "../../hooks/useCart.js";
import CartItem from "./CartItem";

const CartDrawer = () => {
  const { cartItems, removeFromCart, total } = useCart();
  const isEmpty = cartItems.length === 0;

  return (
    <aside className="cart-drawer">
      <h3>Carrito</h3>
      {isEmpty ? (
        <p className="cart-drawer__empty">Tu carrito está vacío.</p>
      ) : (
        <>
          <div className="cart-drawer__items">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} onRemove={removeFromCart} />
            ))}
          </div>
          <p className="cart-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </p>
          <Link to="/checkout" className="btn btn--primary cart-drawer__checkout">
            Ir al checkout
            <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </>
      )}
    </aside>
  );
};

export default CartDrawer;
