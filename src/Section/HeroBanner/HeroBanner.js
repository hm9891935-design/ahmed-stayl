import { useState } from 'react';
import { Link } from 'react-router-dom';
import './HeroBanner.css';
import bannerBg from '../../assets/images/banner-bg.jpg';
import feat1 from '../../assets/images/featured-01.jpg';
import feat2 from '../../assets/images/featured-02.jpg';
import feat3 from '../../assets/images/featured-03.jpg';

const HeroBanner = () => {
  const [slides, setSlides] = useState([
    { id: 1, image: feat1, title: 'Mountain View' },
    { id: 2, image: feat2, title: 'Sky Horizon' },
    { id: 3, image: feat3, title: 'Road Adventure' },
  ]);

  const handleNext = () => {
    setSlides((prev) => [...prev.slice(1), prev[0]]);
  };

  const handlePrev = () => {
    setSlides((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  };

  return (
    <section
      className="snapx-hero-section"
      style={{ backgroundImage: `url(${bannerBg})` }}
    >
      <div className="snapx-hero-overlay">
        <div className="snapx-container hero-inner">
          <h1>
            Enter a world of <span>Photos</span> &amp; Amazing <span>Awards</span>
          </h1>
          <div className="hero-divider" />
          <p>
            SnapX Photography is a professional website template with 5 different HTML pages
            for maximum customizations. It is free for commercial usage.
          </p>

          <div className="hero-cta-row">
            <Link to="/contests" className="hero-white-outline-btn">
              Explore SnapX Contest
            </Link>
            <a href="#winners" className="hero-video-btn">
              ▶ Watch Our Video Now
            </a>
          </div>

          <div className="hero-carousel-wrapper">
            <button
              type="button"
              className="carousel-circle-btn left"
              onClick={handlePrev}
              aria-label="Previous"
            >
              ‹
            </button>

            <div className="hero-cards-3">
              {slides.map((slide) => (
                <div className="hero-thumb-card" key={slide.id}>
                  <img src={slide.image} alt={slide.title} />
                </div>
              ))}
            </div>

            <button
              type="button"
              className="carousel-circle-btn right"
              onClick={handleNext}
              aria-label="Next"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;