import React, { useEffect, useRef } from 'react';
import './PremiumCarShowcase.css';

// Importing existing assets
import car1 from '../assets/icon4.jpg';
import car2 from '../assets/icon5.jpg';
import car3 from '../assets/icon6.jpg';
import car4 from '../assets/bmw_vintage.png';
import car5 from '../assets/icon7.jpg';

const cars = [
    {
        id: 1,
        brand: "Renault Heritage",
        model: "Type One Classic",
        description: "A timeless masterpiece defining the golden era of automotive engineering, restored to perfection.",
        image: car1,
        specs: { speed: "140 km/h", engine: "V4 Heritage", year: "1968" },
        bgClass: "bg-dark"
    },
    {
        id: 2,
        brand: "Renault Sport",
        model: "Turbo Rallye",
        description: "Built for the track, tamed for the road. Experience the raw power of rally history.",
        image: car2,
        specs: { speed: "210 km/h", engine: "Turbo 2.0", year: "1982" },
        bgClass: "bg-charcoal"
    },
    {
        id: 3,
        brand: "Alpine Legacy",
        model: "Grand Tourer",
        description: "Elegant curves meet aggressive performance in this stunning example of French design.",
        image: car3,
        specs: { speed: "240 km/h", engine: "V6 GT", year: "1975" },
        bgClass: "bg-midnight"
    },
    {
        id: 4,
        brand: "BMW Classic",
        model: "2002 Turbo",
        description: "The legend that started it all. Pure driving pleasure in its most authentic form.",
        image: car4,
        specs: { speed: "210 km/h", engine: "2.0L Turbo", year: "1973" },
        bgClass: "bg-dark"
    },
    {
        id: 5,
        brand: "Renault Modern",
        model: "Clio V6",
        description: "A wide-body monster with a mid-mounted engine. The ultimate hot hatch.",
        image: car5,
        specs: { speed: "250 km/h", engine: "3.0L V6", year: "2003" },
        bgClass: "bg-charcoal"
    }
];

const PremiumCarShowcase = () => {
    const observerRef = useRef(null);

    useEffect(() => {
        const options = {
            root: null,
            rootMargin: '-20% 0px', // Trigger when section is 20% into view
            threshold: 0.3
        };

        const callback = (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                } else {
                    // Optional: remove class to replay animation when scrolling back up?
                    // entry.target.classList.remove('visible'); 
                }
            });
        };

        observerRef.current = new IntersectionObserver(callback, options);

        const sections = document.querySelectorAll('.car-section');
        sections.forEach(section => observerRef.current.observe(section));

        return () => {
            if (observerRef.current) observerRef.current.disconnect();
        };
    }, []);

    return (
        <div className="premium-showcase-container">
            {/* Intro Header */}
            <section className="intro-section">
                <h1 className="intro-title">Automotive<br />Excellence</h1>
                <p className="intro-subtitle">A journey through time and speed.</p>

                <div className="scroll-indicator">
                    <p className="scroll-text">Scroll to Explore</p>
                    <div className="scroll-line"></div>
                </div>
            </section>

            {/* Car Sections */}
            {cars.map((car, index) => (
                <section key={car.id} className={`car-section ${car.bgClass} ${index % 2 === 1 ? 'reverse-layout' : ''}`}>
                    <div className="section-content">
                        <div className="car-info">
                            <span className="car-brand">{car.brand}</span>
                            <h2 className="car-model">{car.model}</h2>
                            <p className="car-desc">{car.description}</p>

                            <div className="specs-grid">
                                <div className="spec-item">
                                    <span className="spec-value">{car.specs.speed}</span>
                                    <span className="spec-label">Max Speed</span>
                                </div>
                                <div className="spec-item">
                                    <span className="spec-value">{car.specs.engine}</span>
                                    <span className="spec-label">Engine</span>
                                </div>
                                <div className="spec-item">
                                    <span className="spec-value">{car.specs.year}</span>
                                    <span className="spec-label">Year</span>
                                </div>
                            </div>
                        </div>

                        <div className="car-visual">
                            <div className="visual-bg-glow"></div>
                            <img src={car.image} alt={car.model} className="car-image" />
                        </div>
                    </div>
                </section>
            ))}

            <section className="intro-section" style={{ height: '50vh' }}>
                <h3 className="intro-subtitle" style={{ opacity: 1 }}>Fin.</h3>
            </section>
        </div>
    );
};

export default PremiumCarShowcase;
