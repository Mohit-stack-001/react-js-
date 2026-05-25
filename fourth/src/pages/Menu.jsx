import React, { useState } from "react";
import { Link } from "react-router-dom";

const Menu = () => {
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState(300);
  const [cart, setCart] = useState([]);

  const menuItems = [
    {
      id: 1,
      name: "Cappuccino",
      price: 179,
      rating: 4.5,
      best: true,
      img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      name: "Caramel Latte",
      price: 199,
      rating: 4.8,
      best: true,
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      name: "Dark Espresso",
      price: 149,
      rating: 4.3,
      best: false,
      img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      name: "Mocha",
      price: 189,
      rating: 4.6,
      best: false,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcoQTueGUDXOdy5ET04Eg03HH6NI0m1LcYeg&s",
    },
    {
      id: 5,
      name: "Cold Brew",
      price: 189,
      rating: 4.7,
      best: true,
      img: "data:image/jpeg;base64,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",
    },
    {
      id: 6,
      name: "Iced Latte",
      price: 199,
      rating: 4.4,
      best: false,
      img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 7,
      name: "Vanilla Frappé",
      price: 219,
      rating: 4.9,
      best: true,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxwt2JHDJH8bOT_oK67n-1ZNHZA_-e2BKIjg&s",
    },
    {
      id: 8,
      name: "Americano",
      price: 169,
      rating: 4.2,
      best: false,
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    },
  ];

 const addToCart = (item) => {
  const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

  const updatedCart = [...existingCart, item];

  localStorage.setItem("cart", JSON.stringify(updatedCart));

  setCart(updatedCart);
};
  const filteredItems = menuItems.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) &&
      item.price <= maxPrice
  );

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: "40px", background: "#111", minHeight: "100vh", color: "#fff" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>☕ Our Coffee Menu</h1>

      {/* Search + Filter */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <input
          type="text"
          placeholder="Search Coffee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            marginRight: "20px",
            borderRadius: "20px",
            border: "none",
          }}
        />

        <label>Max Price: ₹{maxPrice}</label>
        <input
          type="range"
          min="100"
          max="300"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      {/* Menu Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
        }}
      >
        {filteredItems.map((item) => (
          <div
            key={item.id}
            style={{
              background: "#222",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 4px 15px rgba(0,0,0,0.5)",
              transition: "0.3s",
            }}
          >
            <div style={{ position: "relative" }}>
              <img
                src={item.img}
                alt={item.name}
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
              />
              {item.best && (
                <span
                  style={{
                    position: "absolute",
                    top: "10px",
                    left: "10px",
                    background: "gold",
                    color: "#000",
                    padding: "5px 10px",
                    borderRadius: "20px",
                    fontSize: "12px",
                  }}
                >
                  ⭐ Best Seller
                </span>
              )}
            </div>

            <div style={{ padding: "15px" }}>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <p>⭐ {item.rating}</p>

              <button
                onClick={() => addToCart(item)}
                style={{
                  background: "#ff9800",
                  border: "none",
                  padding: "10px 15px",
                  borderRadius: "20px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Add to Cart 🛒
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Section */}
      {/* Cart Section */}
<div style={{ marginTop: "50px", background: "#222", padding: "20px", borderRadius: "15px" }}>
  <h2>🛒 Cart ({cart.length} items)</h2>

  {cart.map((item, index) => (
    <p key={index}>
      {item.name} - ₹{item.price}
    </p>
  ))}

  <h3>Total: ₹{total}</h3>

  {cart.length > 0 && (
    <Link to="/cart" state={{ cart }}>
      <button
        style={{
          background: "#ff9800",
          border: "none",
          padding: "10px 20px",
          borderRadius: "20px",
          cursor: "pointer",
          fontWeight: "bold",
          marginTop: "10px"
        }}
      >
        Go To Cart Page 🛒
      </button>
    </Link>
  )}
</div>
    </div>
  );
};

export default Menu;