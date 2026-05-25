import React, { useEffect, useState } from "react";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(savedOrders);
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>📦 Your Orders</h1>

        {orders.length === 0 ? (
          <p>No previous orders found.</p>
        ) : (
          orders.map((order) => (
            <div key={order.id} style={styles.orderBox}>
              <p><strong>Date:</strong> {order.date}</p>

              {order.items.map((item, i) => (
                <div key={i}>
                  {item.name} × {item.qty || 1}
                </div>
              ))}

              <h3>Total: ₹{order.total}</h3>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    padding: "60px 10%",
    background: "#1c1c1c",
    display: "flex",
    justifyContent: "center",
  },
  card: {
    background: "white",
    padding: "40px",
    borderRadius: "20px",
    width: "800px",
  },
  orderBox: {
    borderBottom: "1px solid #ddd",
    padding: "20px 0",
  },
};

export default Orders;