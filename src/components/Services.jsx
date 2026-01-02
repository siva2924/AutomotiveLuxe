// src/components/Services.jsx
import React from "react";
import service1 from "./service1.jpg";
import service2 from "./service2.jpg";
import "./Services.css";

export default function Services() {
  const services = [
    { title: "Rencontrez un ambassadeur", image: service1 },
    { title: "Réservez un essai", image: service2 },
  ];

  return (
    <section id="services" className="services">
      <div className="services-title display-2 fw-bold ">
        Services
      </div>

      <div className="services-row">
        {services.map((service, index) => (
          <div key={index} className="service-item">
            <div className="service-image-wrapper">
              <img src={service.image} alt='' />
              <div className="service-title-overlay">
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


