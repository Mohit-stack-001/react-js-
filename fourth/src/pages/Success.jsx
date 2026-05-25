import React from "react";
import { Link } from "react-router-dom";

const Success = () => {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>🎉 Payment Successful!</h1>
        <p>Your coffee is on the way ☕</p>

        <Link to="/">
          <button style={styles.btn}>Back to Home</button>
        </Link>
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
    background: "linear-gradient(135deg,#6f4e37,#3e2723)",
  },
  card: {
    background: "white",
    padding: "40px",
    borderRadius: "20px",
    textAlign: "center",
  },
  btn: {
    marginTop: "20px",
    padding: "10px 25px",
    borderRadius: "25px",
    border: "none",
    background: "#6f4e37",
    color: "white",
    cursor: "pointer",
  },
};

export default Success;