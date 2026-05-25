import React, { useState, useEffect } from "react";

// ================= Destination Data =================
const destinationsData = [
  {
    category: "Beaches",
    title: "Tropical Beaches",
    desc: "Sun, sand, and crystal-clear waters for ultimate relaxation.",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
  {
    category: "Mountains",
    title: "Majestic Mountains",
    desc: "Snow-capped peaks, hiking trails, and serene escapes.",
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
  },
  {
    category: "Cities",
    title: "Vibrant Cities",
    desc: "Cultural hubs, nightlife, and unforgettable urban adventures.",
    img: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80",
  },
  {
    category: "Forests",
    title: "Lush Forests",
    desc: "Reconnect with nature with serene forest trails and wildlife.",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
  },
  {
    category: "Adventure",
    title: "Adventure Tours",
    desc: "Trekking, rafting, and adrenaline-pumping activities.",
    img: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    category: "Luxury",
    title: "Luxury Resorts",
    desc: "Premium stays with stunning views and exclusive services.",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
  },
];

const categories = ["All", "Beaches", "Mountains", "Cities", "Forests", "Adventure", "Luxury"];

function TourismWebsite() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [carouselIndex, setCarouselIndex] = useState(0);

  const filteredDestinations =
    selectedCategory === "All"
      ? destinationsData
      : destinationsData.filter(dest => dest.category === selectedCategory);

  // ================= AUTOPLAY CAROUSEL =================
  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex(prev =>
        prev === filteredDestinations.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [filteredDestinations]);

  const nextSlide = () => setCarouselIndex((carouselIndex + 1) % filteredDestinations.length);
  const prevSlide = () => setCarouselIndex(
    carouselIndex === 0 ? filteredDestinations.length - 1 : carouselIndex - 1
  );

  return (
    <div className="font-sans">
      {/* ================= HERO ================= */}
      <div
        className="relative w-full h-screen bg-cover bg-center animate-zoom"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80"></div>
        <div className="relative z-10 h-full flex flex-col">
          

          <div className="flex flex-1 flex-col justify-center items-center text-center px-6">
            <h2 className="text-white text-4xl md:text-6xl font-extrabold leading-tight">
              Discover Your Next
            </h2>
            <span className="text-yellow-400 text-4xl md:text-6xl font-extrabold mt-2">
              Adventure
            </span>
            <p className="text-gray-200 mt-6 max-w-2xl text-lg">
              Beaches, mountains, cities, forests, adventure tours, and luxury resorts – your dream vacation awaits.
            </p>

            {/* Search Box */}
            <div className="mt-10 w-full max-w-xl backdrop-blur-md bg-white/20 border border-white/30 rounded-full flex items-center shadow-xl overflow-hidden">
              <input
                type="text"
                placeholder="Search destinations, cities, experiences..."
                className="flex-1 px-6 py-4 bg-transparent text-white placeholder-gray-200 outline-none"
              />
              <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 font-semibold transition">
                Search
              </button>
            </div>

            <button className="mt-8 bg-green-500 hover:bg-green-600 text-white px-10 py-3 rounded-full text-lg font-semibold shadow-lg transition">
              Explore Now
            </button>
          </div>
        </div>
      </div>

      {/* ================= CATEGORY FILTER ================= */}
      <section className="py-16 px-8 lg:px-16 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-8">Top Picks</h2>
        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setCarouselIndex(0);
              }}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                selectedCategory === cat
                  ? "bg-yellow-500 text-white"
                  : "bg-white text-gray-700 hover:bg-yellow-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ================= CAROUSEL ================= */}
        {filteredDestinations.length > 0 && (
          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-xl shadow-2xl relative group">
              <img
                src={filteredDestinations[carouselIndex].img}
                alt={filteredDestinations[carouselIndex].title}
                className="w-full h-80 md:h-96 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-6">
                <h3 className="text-2xl font-bold text-white">
                  {filteredDestinations[carouselIndex].title}
                </h3>
                <p className="text-gray-200 mt-2">
                  {filteredDestinations[carouselIndex].desc}
                </p>
              </div>
            </div>

            <button
              onClick={prevSlide}
              className="absolute top-1/2 -translate-y-1/2 left-2 bg-white/60 hover:bg-white/80 rounded-full p-2 text-xl font-bold transition"
            >
              ‹
            </button>
            <button
              onClick={nextSlide}
              className="absolute top-1/2 -translate-y-1/2 right-2 bg-white/60 hover:bg-white/80 rounded-full p-2 text-xl font-bold transition"
            >
              ›
            </button>
          </div>
        )}
      </section>

      {/* ================= ADVENTURE SECTION ================= */}
      <section className="py-16 px-8 lg:px-16 bg-white">
        <h2 className="text-4xl font-bold text-center mb-12">Adventure Tours</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80" alt="Hiking" className="w-full h-64 object-cover"/>
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">Mountain Hiking</h3>
              <p className="text-gray-600">Experience thrilling hikes in breathtaking mountain ranges.</p>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img src="https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=800&q=80" alt="Rafting" className="w-full h-64 object-cover"/>
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">River Rafting</h3>
              <p className="text-gray-600">Adventure on thrilling river rapids for adrenaline seekers.</p>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80" alt="City Adventure" className="w-full h-64 object-cover"/>
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">Urban Exploration</h3>
              <p className="text-gray-600">Discover hidden gems and local cultures in bustling cities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= LUXURY RESORTS ================= */}
      <section className="py-16 px-8 lg:px-16 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-12">Luxury Resorts</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80" alt="Resort 1" className="w-full h-64 object-cover"/>
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">Oceanview Retreat</h3>
              <p className="text-gray-600">Relax in luxury by the ocean with premium services.</p>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80" alt="Resort 2" className="w-full h-64 object-cover"/>
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">Mountain Lodge</h3>
              <p className="text-gray-600">Wake up to breathtaking mountain views in style.</p>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img src="https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=800&q=80" alt="Resort 3" className="w-full h-64 object-cover"/>
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">Forest Hideaway</h3>
              <p className="text-gray-600">Escape into serenity with private forest lodges.</p>
            </div>
          </div>
        </div>
      </section>

      

      {/* ================= ANIMATION STYLE ================= */}
      <style>
        {`
          @keyframes zoomEffect {
            0% { transform: scale(1); }
            100% { transform: scale(1.05); }
          }
          .animate-zoom {
            animation: zoomEffect 25s ease-in-out infinite alternate;
          }
        `}
      </style>
    </div>
  );
}

export default TourismWebsite;
