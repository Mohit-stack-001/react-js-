
import { useLocation, Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
const Cart = () => {
  const [cart, setCart] = useState([]);

useEffect(() => {
  const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
  setCart(savedCart);
}, []);

  const increaseQty = (index) => {
  const updated = [...cart];
  updated[index].qty = (updated[index].qty || 1) + 1;
  setCart(updated);
  localStorage.setItem("cart", JSON.stringify(updated));
};

  const decreaseQty = (index) => {
  const updated = [...cart];
  if ((updated[index].qty || 1) > 1) {
    updated[index].qty -= 1;
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  }
};

  const removeItem = (index) => {
  const updated = cart.filter((_, i) => i !== index);
  setCart(updated);
  localStorage.setItem("cart", JSON.stringify(updated));
};

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.qty || 1),
    0
  );

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>🛒 Your Coffee Cart</h1>

        {cart.length === 0 && (
          <div style={styles.emptyBox}>
            <h2>Your cart is empty ☕</h2>
            <p>Add some delicious coffee from menu.</p>
            <Link to="/">
              <button style={styles.backBtn}>Browse Menu</button>
            </Link>
          </div>
        )}

        {cart.map((item, index) => (
          <div key={index} style={styles.item}>
            <img
              src={item.image || "https://images.unsplash.com/photo-1509042239860-f550ce710b93"}
              alt={item.name}
              style={styles.image}
            />

            <div style={styles.details}>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

              <div style={styles.qtyControls}>
                <button onClick={() => decreaseQty(index)}>-</button>
                <span>{item.qty || 1}</span>
                <button onClick={() => increaseQty(index)}>+</button>
              </div>
            </div>

            <div style={styles.rightSide}>
              <p style={styles.itemTotal}>
                ₹{item.price * (item.qty || 1)}
              </p>
              <button
                style={styles.removeBtn}
                onClick={() => removeItem(index)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        {cart.length > 0 && (
          <>
            <div style={styles.summary}>
              <h2>Total: ₹{total}</h2>
              <Link to="/payment" state={{ cart }}>
                <button style={styles.payBtn}>
                  Proceed to Payment 💳
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    padding: "60px 10%",
    background: "linear-gradient(135deg, #3e2723, #1c1c1c)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "100%",
    maxWidth: "900px",
    background: "#fff",
    borderRadius: "20px",
    padding: "40px",
    boxShadow: "0 30px 80px rgba(0,0,0,0.4)",
  },
  heading: {
    textAlign: "center",
    color: "#6f4e37",
    marginBottom: "30px",
  },
  item: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: "1px solid #eee",
    padding: "20px 0",
  },
  image: {
    width: "100px",
    height: "100px",
    objectFit: "cover",
    borderRadius: "15px",
  },
  details: {
    flex: 1,
    marginLeft: "20px",
  },
  qtyControls: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "10px",
  },
  rightSide: {
    textAlign: "right",
  },
  itemTotal: {
    fontWeight: "bold",
    marginBottom: "10px",
  },
  removeBtn: {
    background: "transparent",
    border: "none",
    color: "red",
    cursor: "pointer",
  },
  summary: {
    marginTop: "30px",
    textAlign: "right",
  },
  payBtn: {
    marginTop: "15px",
    padding: "12px 30px",
    borderRadius: "30px",
    border: "none",
    background: "#6f4e37",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    transition: "0.3s",
  },
  backBtn: {
    marginTop: "15px",
    padding: "10px 25px",
    borderRadius: "25px",
    border: "none",
    background: "#6f4e37",
    color: "white",
    cursor: "pointer",
  },
  emptyBox: {
    textAlign: "center",
    padding: "40px 0",
  },
};

export default Cart;