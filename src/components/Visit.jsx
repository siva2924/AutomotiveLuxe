import React from "react";
import "./Visit.css";
import cliorama from "../assets/icon8.jpg";

export default function Visit() {
  return (
    <section id="visit" className="visit-section">
      <div className="visit-banner" style={{ backgroundImage: `url(${cliorama})` }}>
        {/* Background Image is handled in inline style to avoid CSS path resolution errors */}

        <div className="visit-content container">
          <div className="row align-items-center h-100">

            {/* Left Text */}
            <div className="col-md-6 text-white">
              <h2 className="visit-title">
                plan your visit to 53 <br />
                champs-élysées, paris
              </h2>
            </div>

            {/* Right Phone Mockup */}
            <div className="col-md-6 d-flex justify-content-center justify-content-md-end">
              <div className="phone-mockup">
                <div className="phone-screen">
                  {/* Mock App Interface */}
                  <div className="app-header">
                    <h3>ground floor</h3>
                    <span>select an area</span>
                  </div>
                  <div className="app-map-visual">
                    {/* Abstract map representation */}
                    <div className="map-node node-1">
                      <span className="icon">☕</span>
                      <span className="label">le café</span>
                    </div>
                    <div className="map-node node-2">
                      <span className="icon">🛍️</span>
                      <span className="label">the store</span>
                    </div>
                    <div className="map-node node-3">
                      <span className="icon">ℹ️</span>
                      <span className="label">reception</span>
                    </div>

                    {/* Simple Isometric Block for 'building' */}
                    <div className="iso-block"></div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
