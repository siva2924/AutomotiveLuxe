import "./History.css";


import vintage1 from "../assets/icon1.jpg";
import vintage2 from "../assets/icon2.jpg";
import vintage3 from "../assets/icon3.jpg";
import bmwVintage from "../assets/bmw_vintage.png";

const cars = [
  {
    id: 1,
    name: "Renault Celtaquatre 1930s",
    image: vintage1,
    video: null,
  },
  {
    id: 2,
    name: "Renault NN Torpedo 1920s",
    image: vintage2,
    video: null,
  },
  {
    id: 3,
    name: "Renault 4CV 1950s",
    image: vintage3,
    video: null,
  },
  {
    id: 4,
    name: "BMW 507 Roadster",
    image: bmwVintage,
    video: null,
  },
];

export default function Cars() {
  return (
    <section id="cars" className="cars">
      <div className="display-2 fw-bold text-center mb-4">
        plus d’un siècle <br /> sur les Champs
      </div>

      <div className="container">
        <div className="cars-scroll-wrapper">
          <div className="cars-scroll-track">
            {[...cars, ...cars].map((car, index) => (
              <div key={index} className="car-card">

                {/* IMAGE */}
                <img
                  src={car.image}
                  alt={car.name}
                  className="car-image"
                />

                {/* VIDEO */}
                {car.video && (
                  <video
                    className="car-video"
                    src={car.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                )}


              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
