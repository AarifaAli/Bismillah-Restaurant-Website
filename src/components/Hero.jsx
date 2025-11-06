import React from 'react'
import '../App.css';

const Hero = () => {
  return (
    <section
    id="home"
    className="hero-section bg-dark text-white position-relative d-flex align-items-center
    justify-content-center text-center p-4"
    style={{
      backgroundImage: "url(https://png.pngtree.com/background/20210709/original/pngtree-thanksgiving-food-background-material-picture-image_929966.jpg)",
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
    >
      {/* Overlay */}
      <div className="position-absolute top-0 start-0 w-100 h-100 bg-black opacity-75">

        <div className="position-relative z-index-1">
          <h2 className="display-3 fw-bold text-warning font-serif mb-4">Taste the Tradition</h2>
          <p className="fs-2 mb-4">Authentic Flavors at Bismillah Restaurant</p>
          <p className="fs-5 text-light mb-4">Located in Society Phase 1, Jamshoro</p>
          <a href="#menu" className="btn btn-warning text-dark fw-bold py-3 px-5 rounded-pill fs-5 shadow-lg">
            View Our Menu</a>
        </div>
      </div>
    </section>
  );
};

export default Hero
