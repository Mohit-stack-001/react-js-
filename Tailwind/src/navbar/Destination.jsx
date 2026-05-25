import React from "react";

const DestinationPage = () => {
  const destination = {
    name: "Santorini, Greece",
    tagline: "Timeless Beauty. Endless Blue.",
    description:
      "Santorini is a jewel of the Aegean Sea, famous for its dramatic cliffs, whitewashed villages, luxury cave hotels, and unforgettable sunsets over the caldera.",

    heroImage:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff", // Santorini cliff sunset

    highlights: [
      {
        title: "Cliffside Luxury Villas",
        description:
          "Stay in world-class cave suites carved into volcanic cliffs with infinity pools overlooking the sea.",
      },
      {
        title: "Golden Caldera Sunsets",
        description:
          "Witness nature’s masterpiece as the sun melts into the Aegean horizon.",
      },
      {
        title: "Private Catamaran Cruises",
        description:
          "Sail across crystal waters with champagne, fine dining, and panoramic views.",
      },
    ],

    gallery: [
      "https://images.unsplash.com/photo-1505761671935-60b3a7427bad", // white houses
      "https://images.unsplash.com/photo-1548586196-aa5803b773f9", // blue domes
      "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba", // cliff sunset
    ],
  };

  const section = {
    width: "90%",
    maxWidth: "1300px",
    margin: "120px auto",
  };

  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "#f1f5f9",
        color: "#0f172a",
      }}
    >
      {/* HERO SECTION */}
      <section
        style={{
          height: "100vh",
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.7)), url(${destination.heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "#fff",
        }}
      >
        <div style={{ maxWidth: "900px" }}>
          <h1
            style={{
              fontSize: "4.5rem",
              fontWeight: "700",
              letterSpacing: "2px",
              marginBottom: "20px",
            }}
          >
            {destination.name}
          </h1>

          <p
            style={{
              fontSize: "1.4rem",
              opacity: 0.9,
              marginBottom: "40px",
            }}
          >
            {destination.tagline}
          </p>

          <button
            style={{
              padding: "16px 48px",
              fontSize: "1rem",
              fontWeight: "600",
              borderRadius: "50px",
              border: "none",
              cursor: "pointer",
              background:
                "linear-gradient(135deg, #0ea5e9, #2563eb)",
              color: "#fff",
              boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
              transition: "all 0.3s ease",
            }}
          >
            Reserve Your Escape
          </button>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section style={section}>
        <div
          style={{
            background: "#ffffff",
            padding: "80px",
            borderRadius: "30px",
            boxShadow: "0 40px 80px rgba(0,0,0,0.08)",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "2.8rem", marginBottom: "30px" }}>
            Discover the Essence of Elegance
          </h2>

          <p
            style={{
              fontSize: "1.15rem",
              lineHeight: "1.9",
              color: "#475569",
              maxWidth: "800px",
              margin: "0 auto",
            }}
          >
            {destination.description}
          </p>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section style={section}>
        <h2
          style={{
            textAlign: "center",
            fontSize: "2.5rem",
            marginBottom: "70px",
          }}
        >
          Exclusive Experiences
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "50px",
          }}
        >
          {destination.highlights.map((item, index) => (
            <div
              key={index}
              style={{
                padding: "50px",
                borderRadius: "25px",
                background: "#ffffff",
                boxShadow: "0 25px 60px rgba(0,0,0,0.08)",
                transition: "transform 0.3s ease",
              }}
            >
              <h3
                style={{
                  fontSize: "1.5rem",
                  marginBottom: "20px",
                }}
              >
                {item.title}
              </h3>

              <p style={{ color: "#64748b", lineHeight: "1.8" }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section style={section}>
        <h2
          style={{
            textAlign: "center",
            fontSize: "2.5rem",
            marginBottom: "70px",
          }}
        >
          A Visual Escape
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "40px",
          }}
        >
          {destination.gallery.map((img, index) => (
            <div
              key={index}
              style={{
                overflow: "hidden",
                borderRadius: "30px",
                boxShadow: "0 30px 70px rgba(0,0,0,0.15)",
              }}
            >
              <img
                src={img}
                alt="Santorini view"
                style={{
                  width: "100%",
                  height: "400px",
                  objectFit: "cover",
                  transition: "transform 0.6s ease",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "scale(1.08)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        style={{
          marginTop: "150px",
          padding: "120px 20px",
          textAlign: "center",
          background:
            "linear-gradient(135deg, #0f172a, #1e3a8a)",
          color: "#fff",
        }}
      >
        <h2
          style={{
            fontSize: "3rem",
            marginBottom: "30px",
          }}
        >
          Begin Your Luxury Journey
        </h2>

        <button
          style={{
            padding: "18px 60px",
            fontSize: "1rem",
            fontWeight: "600",
            borderRadius: "50px",
            border: "none",
            cursor: "pointer",
            background:
              "linear-gradient(135deg, #38bdf8, #6366f1)",
            color: "#fff",
            boxShadow: "0 30px 60px rgba(0,0,0,0.4)",
          }}
        >
          Book Premium Experience
        </button>
      </section>
    </div>
  );
};

export default DestinationPage;