import React, { useEffect, useRef } from 'react';
import './PremiumGlobal.css';
import './PremiumHero.css';
import videoSrc from '../assets/video1.mp4';

const PremiumHero = () => {
    const titleRef = useRef(null);

    useEffect(() => {
        // Simple parallax on scroll
        const handleScroll = () => {
            const scrolled = window.scrollY;
            if (titleRef.current) {
                titleRef.current.style.transform = `translateY(${scrolled * 0.4}px)`;
                titleRef.current.style.opacity = `${1 - scrolled / 500}`;
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="premium-hero-section">
            <video
                autoPlay
                muted
                loop
                playsInline
                className="hero-video-bg"
                src={videoSrc}
            />

            {/* Cinematic Light Sweep Effect */}
            <div className="light-sweep-overlay"></div>

            <div className="hero-overlay"></div>

            <div className="hero-content" ref={titleRef}>
                <p className="hero-subtitle">The Future of Motion</p>
                <h1 className="hero-title">
                    Beyond<br /><span className="text-gradient">Performance</span>
                </h1>
                <div>
                    <div className="hero-cta glass-panel-hover">
                        Discover Collection
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PremiumHero;
