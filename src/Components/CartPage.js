import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cart } = useCart();

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt="" />
            <div>
              <h4>{item.title}</h4>
              <p>₹{item.price}</p>
            </div>
          </div>
        ))
      )}

      {cart.length > 0 && (
        <button className="checkout-btn">
          Proceed to Checkout
        </button>
      )}
    </div>
  );
}
