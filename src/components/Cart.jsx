import { useState, useEffect } from "react";
import styles from "./Cart.module.css";

export default function Cart({ cart, setCart }) {
  const [isVisible, setIsVisible] = useState(false);
  const [address, setAddress] = useState("");

  // Show cart automatically if there's at least 1 item
  useEffect(() => {
    if (cart.length > 0) setIsVisible(true);
    else setIsVisible(false);
  }, [cart]);

  const updateQuantity = (id, quantity) => {
    const newCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: parseInt(quantity) } : item
    );
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const removeItem = (id) => {
    const newCart = cart.filter((item) => item.id !== id);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = cart.length > 0 ? 10 : 0;
  const total = subtotal + deliveryFee;

  const placeOrder = () => {
    if (!address) {
      alert("Please enter your delivery address.");
      return;
    }

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const newOrder = {
      items: cart,
      address,
      total,
      date: new Date().toLocaleString(),
    };
    localStorage.setItem("orders", JSON.stringify([...orders, newOrder]));

    // Clear cart
    localStorage.removeItem("cart");
    setCart([]);
    setAddress("");

    alert("Your order has been placed! ✅");
  };

  return (
    <div className={`${styles.cartPanel} ${isVisible ? styles.visible : ""}`}>
      <h3>Your Cart</h3>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className={styles.items}>
            {cart.map((item) => (
              <div key={item.id} className={styles.item}>
                <span>{item.name}</span>
                <span>{item.price.toFixed(2)} kr</span>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.id, e.target.value)}
                />
                <button onClick={() => removeItem(item.id)}>X</button>
              </div>
            ))}
          </div>

          <div className={styles.summary}>
            <p>Subtotal: {subtotal.toFixed(2)} kr</p>
            <p>Delivery: {deliveryFee.toFixed(2)} kr</p>
            <h4>Total: {total.toFixed(2)} kr</h4>
            <input
              type="text"
              placeholder="Enter your delivery address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <button className={styles.placeOrder} onClick={placeOrder}>
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}
