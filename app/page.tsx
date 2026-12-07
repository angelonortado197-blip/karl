"use client";

import { useState } from "react";

const slides = [
  {
    title: "Discover Manaoag",
    subtitle:
      "A place of faith, culture, and beautiful traditions in Pangasinan.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3U9_03k5zxnYGcLOFp3rjlLtpWOV5TX44IRk7ht_WDA&s=10",
    label: "WELCOME TO MANAOAG",
    button: "Explore Manaoag",
  },
  {
    title: "Our Lady of Manaoag",
    subtitle:
      "Discover the famous Marian shrine and the spiritual heart of the town.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-cUSSCYsuqKn9QyHvQ4OcELhTQ1mF0dNbQcOmbZAZkw&s=10",
    label: "A PLACE OF DEVOTION",
    button: "Discover the Shrine",
  },
  {
    title: "A Journey of Faith",
    subtitle:
      "Find peace, hope, and inspiration in a meaningful pilgrimage.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe-SxhdLY0pYSgAaA43qeDd9CEYSOut3eRbhLdxN3bpg&s=10",
    label: "FAITH AND SPIRITUALITY",
    button: "Experience Faith",
  },
  {
    title: "Culture and Tradition",
    subtitle:
      "Celebrate Filipino heritage, local traditions, and community life.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqUernCcx5ik7dvL_jmxDkMhEvIcdUSsvaW7OV4C-Rlg&s=10",
    label: "OUR RICH HERITAGE",
    button: "Explore Culture",
  },
  {
    title: "Your Next Adventure",
    subtitle:
      "Plan your visit and create memorable experiences in Manaoag, Pangasinan.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7iG9EV6whGI9fECRXaL5ljoOpemlv3dddkitPOo_9AQ&s=10",
    label: "VISIT PANGASINAN",
    button: "Plan Your Visit",
  },
];

const attractions = [
  {
    number: "01",
    category: "PILGRIMAGE",
    title: "Our Lady of Manaoag",
    description:
      "Visit the beloved Marian shrine and learn about its importance to pilgrims.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmIO9o3KtXQpEmXQkOco55QsKFkycy0vmPf2RaW18oFA&s=10",
    link: "https://www.google.com/maps/search/Basilica+of+Our+Lady+of+Manaoag/",
  },
  {
    number: "02",
    category: "SPIRITUALITY",
    title: "A Place for Prayer",
    description:
      "Take a quiet moment for reflection, gratitude, and personal devotion.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqUernCcx5ik7dvL_jmxDkMhEvIcdUSsvaW7OV4C-Rlg&s=10",
    link: "https://www.google.com/maps/search/churches+in+Manaoag+Pangasinan/",
  },
  {
    number: "03",
    category: "LOCAL EXPERIENCE",
    title: "Explore the Town",
    description:
      "Discover local food, community life, and nearby destinations.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyqs-ZGNn-vjcZ2f6wEnivbJAb5WYPwLqSYNVG7YPXwA&s=10",
    link: "https://www.google.com/maps/search/tourist+attractions+near+Manaoag+Pangasinan/",
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slide = slides[currentSlide];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  return (
    <main>
      <nav className="navbar">
        <a className="logo" href="#home">
          <span className="logo-icon">✦</span> MANAOAG
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#attractions">Attractions</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#attractions" className="nav-button">
          Explore More <span>↗</span>
        </a>
      </nav>

      <section id="home" className="hero">
        {slides.map((item, index) => (
          <div
            key={item.title}
            className={`slide ${
              currentSlide === index ? "active" : ""
            }`}
            style={{
              backgroundImage: `linear-gradient(
                90deg,
                rgba(25, 22, 17, 0.84) 0%,
                rgba(25, 22, 17, 0.50) 52%,
                rgba(25, 22, 17, 0.15) 100%
              ), url("${item.image}")`,
            }}
            aria-hidden={currentSlide !== index}
          />
        ))}

        <div className="hero-content" key={slide.title}>
          <p className="eyebrow">
            <span className="eyebrow-line" />
            {slide.label}
          </p>

          <h1>{slide.title}</h1>

          <p className="description">{slide.subtitle}</p>

          <a href="#about" className="explore-button">
            {slide.button}
            <span className="button-arrow">→</span>
          </a>

          <p className="hero-location">
            <span>⌖</span> Pangasinan, Philippines
          </p>
        </div>

        <button
          type="button"
          className="arrow previous"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          &#10094;
        </button>

        <button
          type="button"
          className="arrow next"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          &#10095;
        </button>

        <div className="slider-bottom">
          <div className="slide-number">
            <strong>
              {String(currentSlide + 1).padStart(2, "0")}
            </strong>
            <span className="number-line" />
            <span>{String(slides.length).padStart(2, "0")}</span>
          </div>

          <div className="dots">
            {slides.map((item, index) => (
              <button
                type="button"
                key={item.title}
                className={`dot ${
                  currentSlide === index ? "selected" : ""
                }`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={
                  currentSlide === index ? "true" : undefined
                }
              />
            ))}
          </div>

          <p className="slider-caption">
            EXPLORE · DISCOVER · EXPERIENCE
          </p>
        </div>
      </section>

      <section id="about" className="about section">
        <p className="section-label">WELCOME TO MANAOAG</p>

        <h2>
          Where Faith Meets
          <br />
          <span>Culture and Heritage</span>
        </h2>

        <p className="about-text">
          Manaoag is a municipality in Pangasinan, Philippines,
          renowned for the Minor Basilica of Our Lady of the
          Rosary of Manaoag. Visitors come to pray, reflect,
          experience Filipino traditions, and discover the
          warmth of the local community.
        </p>

        <a
          className="text-link"
          href="https://www.google.com/maps/search/Manaoag+Pangasinan/"
          target="_blank"
          rel="noreferrer"
        >
          Discover Manaoag on the map <span>→</span>
        </a>
      </section>

      <section id="attractions" className="attractions section">
        <div className="section-heading">
          <div>
            <p className="section-label">EXPLORE THE DESTINATION</p>
            <h2>Discover Manaoag</h2>
          </div>

          <p className="heading-description">
            Discover places that make every visit meaningful.
          </p>
        </div>

        <div className="cards">
          {attractions.map((place) => (
            <article className="card" key={place.number}>
              <div className="card-image">
                <img src={place.image} alt={place.title} loading="lazy" />
              </div>

              <div className="card-content">
                <span className="card-label">
                  {place.number} / {place.category}
                </span>

                <h3>{place.title}</h3>

                <p>{place.description}</p>

                <a
                  href={place.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View location <span>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="visit-banner">
        <p className="section-label">YOUR JOURNEY STARTS HERE</p>

        <h2>Experience the Beauty of Manaoag</h2>

        <p>
          Discover a destination filled with faith, history,
          and meaningful experiences.
        </p>

        <a
          href="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4lmPe9qPy1NRWWCDVYDmNI3d43c46tCDUxmvL44fx6g&s=10"
          target="_blank"
          rel="noreferrer"
          className="explore-button"
        >
          Get Directions <span className="button-arrow">→</span>
        </a>
      </section>

      <footer id="contact">
        <a href="#home" className="logo">
          <span className="logo-icon">✦</span> MANAOAG
        </a>

        <p className="footer-description">
          Discover the heart of Pangasinan.
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#attractions">Attractions</a>
        </div>

        <p className="copyright">
          © 2026 Manaoag Tourism Landing Page
        </p>
      </footer>
    </main>
  );
}