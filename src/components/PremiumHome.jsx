import React from 'react';
import AnimatedNavbar from './AnimatedNavbar';
import PremiumHero from './PremiumHero';
import ShowcaseScroll from './ShowcaseScroll';
import DetailFeature from './DetailFeature';

const PremiumHome = () => {
    return (
        <div className="premium-home-container">
            <AnimatedNavbar />

            <PremiumHero />
            <ShowcaseScroll />
            <DetailFeature />

            {/* Placeholder for Content */}
            <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a', color: '#333' }}>
                <h1>Showcase Loading...</h1>
            </div>
        </div>
    );
};

export default PremiumHome;
