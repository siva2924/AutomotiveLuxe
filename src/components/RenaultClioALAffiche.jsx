import React from 'react';
import './RenaultClioALAffiche.css';
import icon11 from '../assets/icon11.jpg';

const RenaultClioALAffiche = () => {
    return (
        <section className="affiche-section">
            <h2 className="affiche-title">
                Renault Clio<br />
                à l'affiche
            </h2>

            <div className="affiche-image-container">
                <img src={icon11} alt="Renault Clio à l'affiche" className="affiche-image" />

                {/* Optional: The small overlay bar seen at the bottom of the image in the screenshot */}
                <div className="programmation-bar">
                    <span className="icon-calendar">📅</span>
                    <span className="text">programmation</span>
                    <span className="icon-menu">☰</span>
                </div>
            </div>
        </section>
    );
};

export default RenaultClioALAffiche;
