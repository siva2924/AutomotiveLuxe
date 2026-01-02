// src/components/Store.jsx
import React, { useState, useEffect } from "react";
import "./Store.css";

import icon4 from "../assets/icon4.jpg";
import icon5 from "../assets/icon5.jpg";
import icon6 from "../assets/icon6.jpg";
import icon7 from "../assets/icon7.jpg";
import icon8 from "../assets/icon8.jpg";
import icon9 from "../assets/icon9.jpg";
import icon10 from "../assets/icon10.jpg";

const bannerImages = [
  icon4,
  icon5,
  icon6,
  icon7,
  icon8,
  icon9,
  icon10
];

export default function Store() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % bannerImages.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="store" className="store">
      <div className="store-header text-center mb-5">
        <h2 className="section-title">
          the <span className="fw-bold">Originals</span><br />
          <span className="store-title-large">Store</span>
        </h2>
        <p className="section-subtitle mt-3">
          Venez découvrir nos collections lifestyle, miniatures et accessoires<br />
          dans la boutique The Originals Store du défilé renault®.
        </p>
      </div>

      <div className="store-banner">
        {bannerImages.map((img, index) => {
          // Cycle through animations: Right, Left, Top, Bottom
          const directions = ['anim-right', 'anim-left', 'anim-top', 'anim-bottom'];
          const animClass = directions[index % directions.length];

          return (
            <div
              key={index}
              className={`store-banner-image ${index === currentImageIndex ? `active ${animClass}` : ''}`}
              style={{ backgroundImage: `url(${img})` }}
            />
          );
        })}
      </div>
    </section>
  );
}
