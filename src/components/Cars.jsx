// src/components/Cars.jsx
import React from "react";
import "./Cars.css";

const cars = [
  { id: 1, name: "Renault 5 E-Tech électrique", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop" },
  { id: 2, name: "Renault 5 Turbo 3E", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop" },
  { id: 3, name: "Renault Clio full hybrid E-Tech", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop" },
  { id: 4, name: "Renault 4 E-Tech électrique", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop" },
  { id: 5, name: "Renault Captur full hybrid E-Tech", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop" },
  { id: 6, name: "Renault Megane E-Tech électrique", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop" },
  { id: 7, name: "Renault Symbioz full hybrid E-Tech", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop" },
  { id: 8, name: "Renault Arkana full hybrid E-Tech", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop" },
];

export default function Cars() {
  return (
    <section id="cars" className="cars">
    <div className="display-2 fw-bold">
      Voitures à vivre
    </div>
      <div className="container">
        {/* Horizontal Scroll Row */}
        <div className="cars-scroll">
          {cars.map((car) => (
            <div key={car.id} className="car-card">
              <img src={car.image} alt={car.name} className="car-img" />
              <h4 className="car-name">{car.name}</h4>

            </div>
          ))}
        </div>

        <div className="text-center mt-4">
        </div>
      </div>
    </section>
  );
}
