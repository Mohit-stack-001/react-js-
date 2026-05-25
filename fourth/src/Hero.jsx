import React from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Hero.css"

const Hero = () => {
const navigate = useNavigate();
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 500,
    arrows: false
  };

  return (
    <div className="divContain">

      {/* HERO CAROUSEL SECTION */}
      <section className="hero">
        <Slider {...settings}>

          <div className="slide slide1">
            <div className="hero-overlay">
              <div className="hero-text">
                <h1>Freshly Brewed <span>Coffee</span></h1>
                <p>Experience rich aroma & bold flavors.</p>
                <button 
  className="btn primary"
  onClick={() => navigate("/menu")}
>
  Order Now
</button>
              </div>
            </div>
          </div>

          <div className="slide slide2">
            <div className="hero-overlay">
              <div className="hero-text">
                <h1>Premium <span>Espresso</span></h1>
                <p>Strong. Smooth. Unforgettable taste.</p>
                <button className="btn primary">Explore Menu</button>
              </div>
            </div>
          </div>

          <div className="slide slide3">
            <div className="hero-overlay">
              <div className="hero-text">
                <h1>Cold & Hot <span>Blends</span></h1>
                <p>Your daily energy booster.</p>
                <button className="btn primary">Buy Now</button>
              </div>
            </div>
          </div>

        </Slider>
      </section>

      {/* GALLERY SECTION (unchanged) */}
      <section className="gallery">
        <h2>Our Special Blends</h2>
        <div className="gallery-grid">

          {[
            {
              title: "Caramel Latte",
              price: "₹199",
              rating: "⭐⭐⭐⭐☆",
              img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
              badge: "Best Seller"
            },
            {
              title: "Cappuccino",
              price: "₹179",
              rating: "⭐⭐⭐⭐⭐",
              img: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
              badge: "Hot"
            },
            {
              title: "Dark Espresso",
              price: "₹149",
              rating: "⭐⭐⭐⭐☆",
              img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
              badge: "New"
            }
          ].map((item, index) => (
            <div className="card" key={index}>
              <div className="card-img">
                <img src={item.img} alt={item.title} />
                <span className="badge">{item.badge}</span>
              </div>
              <div className="card-content">
                <h4>{item.title}</h4>
                <p>Premium quality coffee with unforgettable taste.</p>
                <div className="card-bottom">
                  <span className="price">{item.price}</span>
                  <span className="rating">{item.rating}</span>
                </div>
                <button className="btn primary small">Add to Cart</button>
              </div>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
};

export default Hero;