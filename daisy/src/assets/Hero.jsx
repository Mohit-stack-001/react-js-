import React from "react";

function App() {
  const styles = {
    page: {
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#f5f1ea",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
    },

    hero: {
      flex: 1,
      backgroundImage:
        "url('https://images.unsplash.com/photo-1509042239860-f550ce710b93')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      padding: "40px",
    },

    overlay: {
      backgroundColor: "rgba(0,0,0,0.6)",
      padding: "50px",
      borderRadius: "10px",
      color: "#fff",
      maxWidth: "600px",
    },

    title: {
      fontSize: "48px",
      fontWeight: "bold",
      marginBottom: "20px",
    },

    subtitle: {
      fontSize: "18px",
      marginBottom: "30px",
      lineHeight: "1.6",
    },

    button: {
      padding: "12px 30px",
      fontSize: "16px",
      borderRadius: "25px",
      border: "none",
      backgroundColor: "#c69c6d",
      color: "#fff",
      cursor: "pointer",
      transition: "0.3s",
    },

    featuresSection: {
      padding: "60px 20px",
      textAlign: "center",
      backgroundColor: "#fff",
    },

    featuresContainer: {
      display: "flex",
      justifyContent: "center",
      gap: "40px",
      flexWrap: "wrap",
      marginTop: "40px",
    },

    card: {
      backgroundColor: "#f8f5f0",
      padding: "30px",
      borderRadius: "10px",
      width: "250px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    },

    cardTitle: {
      fontSize: "20px",
      marginBottom: "10px",
      fontWeight: "bold",
      color: "#6f4e37",
    },

    cardText: {
      fontSize: "14px",
      color: "#555",
      lineHeight: "1.6",
    },
  };

  const handleClick = () => {
    alert("Welcome to Coffee Haven ☕");
  };

  return (
    <div style={styles.page}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.overlay}>
          <h1 style={styles.title}>Coffee Haven</h1>
          <p style={styles.subtitle}>
            Experience the rich aroma and bold taste of freshly brewed coffee.
            Crafted with passion, served with love.
          </p>
          <button
            style={styles.button}
            onClick={handleClick}
            onMouseOver={(e) =>
              (e.target.style.backgroundColor = "#a67c52")
            }
            onMouseOut={(e) =>
              (e.target.style.backgroundColor = "#c69c6d")
            }
          >
            Order Now
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.featuresSection}>
        <h2 style={{ fontSize: "32px", color: "#6f4e37" }}>
          Why Choose Us?
        </h2>

        <div style={styles.featuresContainer}>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Premium Beans</h3>
            <p style={styles.cardText}>
              We source the finest beans from around the world for a rich,
              smooth taste.
            </p>
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Freshly Brewed</h3>
            <p style={styles.cardText}>
              Every cup is brewed fresh to give you the perfect flavor and aroma.
            </p>
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Cozy Ambience</h3>
            <p style={styles.cardText}>
              Relax and enjoy your coffee in a warm and welcoming atmosphere.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;