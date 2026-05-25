const Home = () => {
  return (
    <>
      {/* HERO */}
      <header className="hero">
        <div id="heroCarousel" className="carousel slide carousel-fade position-absolute top-0 start-0 w-100 h-100" data-bs-ride="carousel">
          <div className="carousel-inner h-100">

            <div className="carousel-item active h-100">
              <img src="https://i.pinimg.com/1200x/66/99/ab/6699ab20a1e899c6861e340f363c0a70.jpg" className="d-block w-100 h-100" />
            </div>

            <div className="carousel-item h-100">
              <img src="https://i.pinimg.com/736x/77/e4/22/77e4228b24349d695b08648aa57f251a.jpg" className="d-block w-100 h-100" />
            </div>

            <div className="carousel-item h-100">
              <img src="https://i.pinimg.com/1200x/31/02/2e/31022e5194f6d8565cb8d1bde55c098a.jpg" className="d-block w-100 h-100" />
            </div>

          </div>
        </div>

        <div className="container text-center text-white">
          <h1 className="display-5 fw-bold">Discover unforgettable places</h1>
          <p className="lead">Handpicked destinations. Local experiences. Hassle-free bookings.</p>
          <div className="d-flex justify-content-center gap-2 mt-3">
            <a className="btn btn-light btn-lg" href="#destinations">Explore Destinations</a>
            <button className="btn btn-outline-light btn-lg">Plan your trip</button>
          </div>
        </div>
      </header>

      <main className="py-5">
        <div className="container">

          {/* FEATURES */}
          <section className="mb-5 text-center">
            <div className="row g-3">
              <div className="col-md-4">
                <div className="p-4 border rounded-3">
                  <div className="mb-2">🌍</div>
                  <h5>Curated Trips</h5>
                  <p>Personalised itineraries crafted by experts.</p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="p-4 border rounded-3">
                  <div className="mb-2">🧑‍✈️</div>
                  <h5>Local Guides</h5>
                  <p>Connect with local guides.</p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="p-4 border rounded-3">
                  <div className="mb-2">🔒</div>
                  <h5>Secure Booking</h5>
                  <p>Safe payments.</p>
                </div>
              </div>
            </div>
          </section>

          {/* DESTINATIONS */}
          <section id="destinations" className="mb-5">
            <h2>Top Destinations</h2>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="card">
                  <img src="https://i.pinimg.com/736x/99/99/0c/99990cd430ebc54c4e34dcebb26f4684.jpg" className="card-img-top" />
                  <div className="card-body">
                    <h5>badrinath</h5>
                    <button className="btn btn-primary">Book</button>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card">
                  <img src="https://i.pinimg.com/736x/e1/98/9f/e1989f4fc766b63dbb10f1244f253480.jpg" className="card-img-top" />
                  <div className="card-body">
                    <h5>kedarnath</h5>
                    <button className="btn btn-success">Book</button>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card">
                  <img src="https://i.pinimg.com/1200x/5a/34/d7/5a34d7638bbca5aa5800ea4b610fc7a8.jpg" className="card-img-top" />
                  <div className="card-body">
                    <h5>tungnath</h5>
                    <button className="btn btn-info">Book</button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* GALLERY */}
          <section id="gallery">
            <h3>Gallery</h3>
            <div className="row">
              <div className="col-md-4"><img src="https://i.pinimg.com/1200x/8a/ea/a5/8aeaa5a9a86fa109add8c12e9947b925.jpg" className="img-fluid rounded mb-3"/></div>
              <div className="col-md-4"><img src="https://i.pinimg.com/1200x/06/b4/6e/06b46e67525eed82b398640c451baf9f.jpg" className="img-fluid rounded mb-3"/></div>
              <div className="col-md-4"><img src="https://i.pinimg.com/736x/27/6b/c4/276bc49fc06abcc6b449cc86a9f3d5fb.jpg" className="img-fluid rounded mb-3"/></div>
            </div>
          </section>

        </div>
      </main>
    </>
  );
};

export default Home;