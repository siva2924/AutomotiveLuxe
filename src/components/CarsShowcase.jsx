import React from "react";
import "./CarsShowcase.css";

const items = [
  {
    type: "image",
    src: "/images/cliorama.png",
    alt: "Renault Red Concept"
  },
  {
    type: "image",
    src: "/images/cliorama.png",
    alt: "Renault Red Concept"
  },
  {
    type: "image",
    src: "/images/kiss_spot.png",
    alt: "Kiss Spot Booth"
  },
  {
    type: "image",
    src: "/images/cliorama.png", /* Reusing for length */
    alt: "Renault Concept Art"
  }
];

export default function ImageScroll() {
  return (
    <div className="scroll-wrapper">
      <div className="scroll-track">
        {items.map((item, index) => (
          <div className="scroll-card" key={index}>
            {item.type === 'video' ? (
              <video src={item.src} autoPlay muted loop playsInline className="scroll-media" />
            ) : (
              <img src={item.src} alt={item.alt} className="scroll-media" />
            )}
          </div>
        ))}

        {/* duplicate for smooth infinite scroll */}
        {items.map((item, index) => (
          <div className="scroll-card" key={`dup-${index}`}>
            {item.type === 'video' ? (
              <video src={item.src} autoPlay muted loop playsInline className="scroll-media" />
            ) : (
              <img src={item.src} alt={item.alt} className="scroll-media" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
