import React, { useState, useEffect, useRef } from 'react';
import './EnCeMoment.css';
import cardImage1 from '../assets/icon10.jpg'; // Keeping for the banner logo
import icon6 from '../assets/icon6.jpg';
import icon7 from '../assets/icon7.jpg';
import icon8 from '../assets/icon8.jpg';
import icon9 from '../assets/icon9.jpg';
import icon4 from '../assets/icon4.jpg';
import icon5 from '../assets/icon5.jpg';

const EnCeMoment = () => {
    const filters = ['tout', 'love stage', 'ciné love', 'expériences', 'atelier', 'exposition'];
    const [activeFilter, setActiveFilter] = useState('tout');
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect(); // Only animate once
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const cards = [
        {
            id: 1,
            tag: 'expériences',
            image: icon6,
            dateStart: '08',
            monthStart: 'nov.',
            dateEnd: '05',
            monthEnd: 'avr.',
            title: 'turn the love on'
        },
        {
            id: 2,
            tag: 'expériences',
            image: icon7,
            dateStart: '08',
            monthStart: 'nov.',
            dateEnd: '05',
            monthEnd: 'avr.',
            title: 'kiss spot'
        },
        {
            id: 3,
            tag: 'expériences',
            image: icon8,
            dateStart: '16',
            monthStart: 'nov.',
            dateEnd: '31',
            monthEnd: 'déc.',
            title: "lettre d'amour(s)",
            subtitle: "avec l'association 1 Lettre 1 Sourire"
        },
        {
            id: 4,
            tag: 'expériences',
            image: icon9,
            dateStart: '01',
            monthStart: 'jan.',
            dateEnd: '28',
            monthEnd: 'fév.',
            title: 'atelier créatif',
            subtitle: 'découvrez nos ateliers'
        },
        {
            id: 5,
            tag: 'expériences',
            image: icon4,
            dateStart: '10',
            monthStart: 'mar.',
            dateEnd: '15',
            monthEnd: 'mar.',
            title: 'découverte',
            subtitle: 'nouveaux horizons'
        },
        {
            id: 6,
            tag: 'expériences',
            image: icon5,
            dateStart: '20',
            monthStart: 'avr.',
            dateEnd: '25',
            monthEnd: 'avr.',
            title: 'passion auto',
            subtitle: 'vintage collection'
        }
    ];

    return (
        <section className="en-ce-moment-section" ref={sectionRef}>
            <h2 className="section-title">en ce moment</h2>

            <div className="filters-container">
                {filters.map(filter => (
                    <button
                        key={filter}
                        className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                        onClick={() => setActiveFilter(filter)}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            {/* Part 1: Single Red Banner Card */}
            <div className="red-card-container">
                <div className={`red-card ${isVisible ? 'visible' : ''}`}>
                    <div className="card-logo-col">
                        <img src={cardImage1} alt="Le Défilé Renault Cliorama" className="card-logo" />
                    </div>
                    <div className="card-content-col">
                        <h3 className="card-title">Cliorama au défilé renault®</h3>
                        <p className="card-text">
                            Cliorama investit le défilé renault® pendant cinq mois et devient un lieu d'émotions et de partage pour célébrer l'Amour, à l'image de Renault Clio : intemporelle, audacieuse et humaine.
                        </p>
                        <p className="card-text">
                            Au programme : projections cinéma, talks inspirants, performances musicales et ateliers créatifs pour petits et grands.
                            Réservez dès maintenant votre expérience !
                        </p>
                        <div className="card-btn-container">
                            <span className="date-pill">
                                <span className="calendar-icon">📅</span> du 8 novembre au 5 avril
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Spacer */}
            <div style={{ height: '50px' }}></div>

            {/* Part 2: Card Grid */}
            <div className="cards-grid">
                {cards.map((card, index) => (
                    <div
                        key={card.id}
                        className={`moment-card ${isVisible ? 'visible' : ''}`}
                        style={{
                            backgroundImage: `url(${card.image})`,
                            transitionDelay: `${index * 150}ms`
                        }}
                    >
                        <div className="card-overlay-gradient"></div>

                        <div className="card-top">
                            <span className="card-tag">{card.tag}</span>
                        </div>

                        <div className="card-bottom">
                            <div className="card-date-badge">
                                <div className="date-part">
                                    <span className="date-num">{card.dateStart}</span>
                                    <span className="date-month">{card.monthStart}</span>
                                </div>
                                <div className="date-divider">|</div>
                                <div className="date-part">
                                    <span className="date-num">{card.dateEnd}</span>
                                    <span className="date-month">{card.monthEnd}</span>
                                </div>
                            </div>

                            <div className="card-info">
                                <h3 className="card-main-title">{card.title}</h3>
                                {card.subtitle && <p className="card-subtitle">{card.subtitle}</p>}
                            </div>

                            <button className="info-btn">i</button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default EnCeMoment;
