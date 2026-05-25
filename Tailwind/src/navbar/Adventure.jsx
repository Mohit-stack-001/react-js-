import React, { useState } from "react";

const AdventurePage = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "#f1f5f9",
        color: "#0f172a",
      }}
    >
      {/* HERO */}
      <section
        style={{
          height: "85vh",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.7)), url(https://images.unsplash.com/photo-1501785888041-af3ef285b470)",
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
            Santorini Adventure Series
          </h1>
          <p style={{ fontSize: "1.3rem", marginBottom: "30px" }}>
            Thrill Meets Luxury
          </p>
          <button
            onClick={() => setShowModal(true)}
            style={{
              padding: "16px 50px",
              borderRadius: "50px",
              border: "none",
              background:
                "linear-gradient(135deg,#f97316,#ef4444)",
              color: "#fff",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Start Your Adventure
          </button>
        </div>
      </section>

      {/* FEATURED ACTIVITIES */}
      <section style={{ padding: "100px 10%" }}>
        <h2 style={{ textAlign: "center", fontSize: "2.5rem" }}>
          Epic Experiences
        </h2>

        <div
          style={{
            marginTop: "60px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "40px",
          }}
        >
          {[
            {
              title: "Volcano Hiking",
              desc: "Climb the legendary volcanic trails with expert guides.",
            },
            {
              title: "Cliff Diving",
              desc: "Leap into crystal waters from breathtaking heights.",
            },
            {
              title: "Jet Ski Safari",
              desc: "Speed across the Aegean Sea with panoramic views.",
            },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                padding: "40px",
                borderRadius: "25px",
                background: "#ffffff",
                boxShadow:
                  "0 20px 50px rgba(0,0,0,0.08)",
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform =
                  "translateY(-10px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform =
                  "translateY(0px)")
              }
            >
              <h3>{item.title}</h3>
              <p style={{ marginTop: "15px", color: "#64748b" }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ADVENTURE PACKAGES */}
      <section
        style={{
          padding: "100px 10%",
          background:
            "linear-gradient(135deg,#0f172a,#1e293b)",
          color: "#fff",
        }}
      >
        <h2 style={{ textAlign: "center", fontSize: "2.5rem" }}>
          Adventure Packages
        </h2>

        <div
          style={{
            marginTop: "60px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "40px",
          }}
        >
          {[
            { name: "Explorer", price: "$799" },
            { name: "Extreme", price: "$1499" },
            { name: "Ultimate Thrill", price: "$2499" },
          ].map((pkg, index) => (
            <div
              key={index}
              style={{
                background: "rgba(255,255,255,0.1)",
                padding: "50px",
                borderRadius: "25px",
                textAlign: "center",
              }}
            >
              <h3>{pkg.name}</h3>
              <h1 style={{ margin: "20px 0" }}>
                {pkg.price}
              </h1>
              <button
                onClick={() => setShowModal(true)}
                style={{
                  padding: "12px 30px",
                  borderRadius: "30px",
                  border: "none",
                  background:
                    "linear-gradient(135deg,#f97316,#ef4444)",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section style={{ padding: "100px 10%" }}>
        <h2 style={{ textAlign: "center", fontSize: "2.5rem" }}>
          Adventure Moments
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
            "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
            "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
            "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
          ].map((img, index) => (
            <div
              key={index}
              style={{
                overflow: "hidden",
                borderRadius: "25px",
                boxShadow:
                  "0 20px 60px rgba(0,0,0,0.15)",
              }}
            >
              <img
                src={img}
                alt="adventure"
                style={{
                  width: "100%",
                  height: "350px",
                  objectFit: "cover",
                  transition: "transform 0.6s ease",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform =
                    "scale(1.08)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform =
                    "scale(1)")
                }
              />
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        style={{
          padding: "100px 10%",
          background: "#ffffff",
        }}
      >
        <h2 style={{ textAlign: "center", fontSize: "2.5rem" }}>
          Adventurer Reviews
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
            "Absolutely thrilling experience! ⭐⭐⭐⭐⭐",
            "Perfect mix of luxury and adventure! ⭐⭐⭐⭐⭐",
            "Best adrenaline trip ever! ⭐⭐⭐⭐⭐",
          ].map((review, index) => (
            <div
              key={index}
              style={{
                padding: "30px",
                borderRadius: "20px",
                background: "#f8fafc",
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
      {showModal && (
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
            <h2>Book Adventure</h2>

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
                  "linear-gradient(135deg,#f97316,#ef4444)",
                color: "#fff",
              }}
            >
              Confirm Booking
            </button>

            <button
              onClick={() => setShowModal(false)}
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

export default AdventurePage;