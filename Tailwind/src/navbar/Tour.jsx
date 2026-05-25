import React, { useState } from "react";

const TourPage = () => {
  const [showBooking, setShowBooking] = useState(false);

  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "#f8fafc",
        color: "#0f172a",
      }}
    >
      {/* HERO */}
      <section
        style={{
          height: "80vh",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.6)), url(https://images.unsplash.com/photo-1505761671935-60b3a7427bad)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "#fff",
        }}
      >
        <div>
          <h1 style={{ fontSize: "4rem", marginBottom: "20px" }}>
            Santorini Luxury Escape
          </h1>
          <p style={{ fontSize: "1.3rem", marginBottom: "30px" }}>
            5 Days / 4 Nights Premium Experience
          </p>
          <button
            onClick={() => setShowBooking(true)}
            style={{
              padding: "16px 50px",
              borderRadius: "50px",
              border: "none",
              background:
                "linear-gradient(135deg,#0ea5e9,#2563eb)",
              color: "#fff",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Book This Tour
          </button>
        </div>
      </section>

      {/* OVERVIEW */}
      <section style={{ padding: "100px 10%", textAlign: "center" }}>
        <h2 style={{ fontSize: "2.5rem", marginBottom: "30px" }}>
          Tour Overview
        </h2>
        <p
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            fontSize: "1.1rem",
            lineHeight: "1.8",
            color: "#475569",
          }}
        >
          Experience the finest of Santorini with luxury accommodation,
          private yacht cruises, curated dining, and unforgettable sunsets.
          Designed for travelers seeking elegance, comfort, and exclusivity.
        </p>
      </section>

      {/* ITINERARY */}
      <section style={{ padding: "100px 10%", background: "#ffffff" }}>
        <h2 style={{ textAlign: "center", fontSize: "2.5rem" }}>
          Itinerary
        </h2>

        <div style={{ marginTop: "60px" }}>
          {[
            "Day 1 – Arrival & Cliffside Welcome Dinner",
            "Day 2 – Private Caldera Cruise",
            "Day 3 – Volcano & Hot Springs Tour",
            "Day 4 – Leisure & Sunset Photography",
            "Day 5 – Departure & Farewell Breakfast",
          ].map((day, index) => (
            <div
              key={index}
              style={{
                marginBottom: "30px",
                padding: "30px",
                borderRadius: "20px",
                background: "#f1f5f9",
                boxShadow:
                  "0 10px 30px rgba(0,0,0,0.05)",
              }}
            >
              <h3>{day}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section style={{ padding: "100px 10%" }}>
        <h2 style={{ textAlign: "center", fontSize: "2.5rem" }}>
          Tour Gallery
        </h2>

        <div
          style={{
            marginTop: "60px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
            gap: "30px",
          }}
        >
          {[
            "https://images.unsplash.com/photo-1548586196-aa5803b773f9",
            "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba",
            "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff",
          ].map((img, index) => (
            <div
              key={index}
              style={{
                overflow: "hidden",
                borderRadius: "25px",
                boxShadow:
                  "0 20px 50px rgba(0,0,0,0.15)",
              }}
            >
              <img
                src={img}
                alt="tour"
                style={{
                  width: "100%",
                  height: "350px",
                  objectFit: "cover",
                }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section
        style={{
          padding: "100px 10%",
          background:
            "linear-gradient(135deg,#1e3a8a,#0f172a)",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "2.5rem" }}>Pricing</h2>

        <div
          style={{
            marginTop: "60px",
            maxWidth: "400px",
            marginLeft: "auto",
            marginRight: "auto",
            background: "rgba(255,255,255,0.1)",
            padding: "50px",
            borderRadius: "30px",
          }}
        >
          <h3>Luxury Package</h3>
          <h1 style={{ margin: "20px 0" }}>$2,499</h1>
          <p>Per Person • All Inclusive</p>

          <button
            onClick={() => setShowBooking(true)}
            style={{
              marginTop: "30px",
              padding: "14px 40px",
              borderRadius: "30px",
              border: "none",
              background:
                "linear-gradient(135deg,#38bdf8,#6366f1)",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Reserve Now
          </button>
        </div>
      </section>

      {/* REVIEWS */}
      <section style={{ padding: "100px 10%", background: "#f1f5f9" }}>
        <h2 style={{ textAlign: "center", fontSize: "2.5rem" }}>
          Guest Reviews
        </h2>

        <div
          style={{
            marginTop: "60px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
            gap: "30px",
          }}
        >
          {[
            "Absolutely breathtaking experience! ⭐⭐⭐⭐⭐",
            "Luxury at its finest. Highly recommended! ⭐⭐⭐⭐⭐",
            "The best tour we have ever taken. ⭐⭐⭐⭐⭐",
          ].map((review, index) => (
            <div
              key={index}
              style={{
                padding: "30px",
                borderRadius: "20px",
                background: "#ffffff",
                boxShadow:
                  "0 10px 30px rgba(0,0,0,0.08)",
              }}
            >
              <p>{review}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BOOKING MODAL */}
      {showBooking && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "50px",
              borderRadius: "30px",
              width: "400px",
            }}
          >
            <h2>Book This Tour</h2>

            <input
              type="date"
              style={{
                width: "100%",
                marginTop: "20px",
                padding: "10px",
              }}
            />

            <button
              style={{
                marginTop: "30px",
                width: "100%",
                padding: "12px",
                borderRadius: "25px",
                border: "none",
                background:
                  "linear-gradient(135deg,#0ea5e9,#2563eb)",
                color: "#fff",
              }}
            >
              Confirm Booking
            </button>

            <button
              onClick={() => setShowBooking(false)}
              style={{
                marginTop: "10px",
                width: "100%",
                padding: "10px",
                borderRadius: "25px",
                border: "none",
                background: "#ddd",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TourPage;