import React from "react";
import photo from "./events-img1.jpg";
import "./Events.css";

const sampleEvents = [
  {
    title: "Cliorama",
    dates: "08 nov. - 05 avr.",
    description: "Découvrez l'univers Clio à travers une exposition immersive"
  }
];

export default function Events() {
  return (
    <section id="events" className="events">
      <h2 className="section-title text-dark fw-bold ">En ce moment</h2>

      <div className="container">
        <div className="row">
          {sampleEvents.map((event, index) => (
            <div key={index} className="col-12">

              {/* Banner Wrapper */}
              <div className="event-banner">

                {/* Image */}
                <img
                  src={photo}
                  alt={event.title}
                  className="event-banner-img"
                />

                {/* Title inside image */}
                <div className="event-banner-title">
                  {event.title}
                </div>

              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
