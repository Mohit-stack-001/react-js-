import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const cart = location.state?.cart || [];

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.qty || 1),
    0
  );

 const handlePayment = () => {
  if (!cart || cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  const previousOrders =
    JSON.parse(localStorage.getItem("orders")) || [];

  const newOrder = {
    id: Date.now(),
    items: cart,
    total: cart.reduce(
      (sum, item) => sum + item.price * (item.qty || 1),
      0
    ),
    date: new Date().toLocaleString(),
  };

  localStorage.setItem(
    "orders",
    JSON.stringify([...previousOrders, newOrder])
  );

  localStorage.removeItem("cart");

  navigate("/success");
};
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>💳 Secure Payment</h1>
        <p>Total Amount: ₹{total}</p>

        <input placeholder="Card Number" style={styles.input} />
        <input placeholder="Card Holder Name" style={styles.input} />
        <input placeholder="Expiry Date" style={styles.input} />
        <input placeholder="CVV" style={styles.input} />

        <button style={styles.payBtn} onClick={handlePayment}>
          Pay Now
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#1c1c1c",
  },
  card: {
    background: "white",
    padding: "40px",
    borderRadius: "20px",
    width: "400px",
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  payBtn: {
    marginTop: "15px",
    padding: "10px 20px",
    background: "#6f4e37",
    color: "white",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
  },
};

export default Payment;