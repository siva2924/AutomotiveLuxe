// src/components/Cafe.jsx
import React from "react";
import "./Cafe.css";
import coffeeTall from "../assets/coffee_tall.png";
import cocktail from "../assets/cocktail.jpg";
import coffeeCup from "../assets/coffee_cup.jpg";



export default function Cafe() {
  return (
    <section id="cafe" className="cafe-section">
      <div className="container">
        <div className="row align-items-center">

          {/* Left: Text Content */}
          <div className="col-lg-5 mb-5 mb-lg-0">
            <h2 className="cafe-title">le café</h2>
            <p className="cafe-desc">
              Installez-vous sur notre terrasse des <br />
              Champs-Élysées et profitez d'une cuisine <br />
              gourmande dans un lieu atypique.
            </p>
            <a href="#cafe-details" className="cafe-link">
              découvrez le café du défilé renault® &gt;
            </a>
          </div>

          {/* Right: Images Collage */}
          <div className="col-lg-7">
            <div className="cafe-collage">

              {/* Left Tall Image */}
              <div className="collage-col left-col">
                <img
                  src={coffeeTall}
                  alt="Cafe Ambiance"
                  className="img-tall"
                  style={{ minHeight: '100%' }}
                />
              </div>

              {/* Right Column (Stacked) */}
              <div className="collage-col right-col">
                <div className="img-wrapper top-img">
                  <img
                    src={cocktail}
                    alt="Cocktails"
                    style={{ minHeight: '100%' }}
                  />
                </div>
                <div className="img-wrapper bottom-img">
                  <img
                    src={coffeeCup}
                    alt="Coffee"
                    style={{ minHeight: '100%' }}
                  />
                </div>
              </div>

              {/* Floating Button */}
              <div className="floating-reserve-btn">
                <div className="round-icon">
                  <img src="https://img.icons8.com/ios-filled/50/ffffff/restaurant-table.png" alt="reserve" style={{ width: '20px' }} />
                </div>
                <span>réservez votre table</span>
                <span className="arrow-icon">—</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
