import React, { useState } from "react";

const Gallery = () => {
  const [category, setCategory] = useState("all");

  const images = [
    {
      id: 1,
      type: "coffee",
      img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      type: "coffee",
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      type: "interior",
      img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      type: "dessert",
      img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 5,
      type: "coffee",
      img: "data:image/jpeg;base64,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",
    },
    {
      id: 6,
      type: "interior",
      img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 7,
      type: "dessert",
      img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 8,
      type: "coffee",
      img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const filteredImages =
    category === "all"
      ? images
      : images.filter((img) => img.type === category);

  return (
    <div style={{ background: "#111", minHeight: "100vh", padding: "40px" }}>
      <h1 style={{ textAlign: "center", color: "#fff", marginBottom: "30px" }}>
        📸 Our Coffee Gallery
      </h1>

      {/* Filter Buttons */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        {["all", "coffee", "dessert", "interior"].map((btn) => (
          <button
            key={btn}
            onClick={() => setCategory(btn)}
            style={{
              margin: "10px",
              padding: "10px 20px",
              borderRadius: "20px",
              border: "none",
              cursor: "pointer",
              background: category === btn ? "#ff9800" : "#333",
              color: "#fff",
              fontWeight: "bold",
              transition: "0.3s",
            }}
          >
            {btn.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Image Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredImages.map((item) => (
          <div
            key={item.id}
            style={{
              overflow: "hidden",
              borderRadius: "15px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.5)",
            }}
          >
            <img
              src={item.img}
              alt=""
              style={{
                width: "100%",
                height: "250px",
                objectFit: "cover",
                transition: "0.4s",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "scale(1.1)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;