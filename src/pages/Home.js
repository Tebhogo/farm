import React from "react";
import { Link } from "react-router-dom";
import { useContent } from "../context/ContentContext";

export default function Home() {
  const { content } = useContent();
  const h = content.home || {};
  const slides = h.slideshow && h.slideshow.length > 0 ? h.slideshow : [];

  return (
    <div>
      {slides.length > 0 && (
        <div className="mb-4 rounded-3 overflow-hidden shadow-sm">
          <div id="homeSlideshow" className="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="5000" style={{ background: "#1a3c1a" }}>
            <div className="carousel-indicators">
              {slides.map((_, i) => (
                <button key={i} type="button" data-bs-target="#homeSlideshow" data-bs-slide-to={i} className={i === 0 ? "active" : ""} aria-label={`Slide ${i + 1}`} />
              ))}
            </div>
            <div className="carousel-inner">
              {slides.map((slide, i) => (
                <div key={i} className={`carousel-item ${i === 0 ? "active" : ""}`} style={{ minHeight: 380 }}>
                  <img src={slide.src} className="d-block w-100" alt={slide.caption || `Slide ${i + 1}`} style={{ objectFit: "cover", minHeight: 380, maxHeight: 420 }} />
                  {(slide.caption || slide.title) && (
                    <div className="carousel-caption d-none d-md-block rounded-3 px-3 py-2" style={{ background: "rgba(0,0,0,0.5)", left: "50%", right: "auto", transform: "translateX(-50%)", bottom: 24 }}>
                      <p className="mb-0 text-white">{slide.caption || slide.title}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
            {slides.length > 1 && (
              <>
                <button className="carousel-control-prev" type="button" data-bs-target="#homeSlideshow" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon" aria-hidden="true" />
                  <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#homeSlideshow" data-bs-slide="next">
                  <span className="carousel-control-next-icon" aria-hidden="true" />
                  <span className="visually-hidden">Next</span>
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <div className="p-4 p-md-5 mb-4 rounded bg-light">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h1 className="display-4 fw-bold text-success">{h.heroTitle || "Born to Farm"}</h1>
            <p className="lead my-3">{h.heroSubtext || ""}</p>
            <div className="mb-2">
              <Link to="/contact" className="btn btn-warning me-2">Contact Us</Link>
              <Link to="/agro-tourism" className="btn btn-success me-2">Book a Visit</Link>
              <Link to="/products" className="btn btn-outline-success">Our Products</Link>
            </div>
          </div>
          <div className="col-md-6 text-center">
            <img src={h.heroImage || ""} alt="Farm Hero" className="img-fluid rounded shadow" style={{ maxHeight: 320 }} />
          </div>
        </div>
      </div>
      <div className="row text-center g-4 mb-5">
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">
              <h5 className="card-title text-success">{h.card1Title || "Products"}</h5>
              <p className="card-text">{h.card1Text || ""}</p>
              <Link to="/products" className="btn btn-link">Learn More</Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">
              <h5 className="card-title text-success">{h.card2Title || "Consulting"}</h5>
              <p className="card-text">{h.card2Text || ""}</p>
              <Link to="/services" className="btn btn-link">Learn More</Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">
              <h5 className="card-title text-success">{h.card3Title || "Agro-Tourism"}</h5>
              <p className="card-text">{h.card3Text || ""}</p>
              <Link to="/agro-tourism" className="btn btn-link">Learn More</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
