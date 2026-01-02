import React, { useEffect, useRef, useState } from 'react';
import './ScrollStack.css';
import icon1 from '../assets/icon1.jpg';
import icon2 from '../assets/icon2.jpg';
import icon3 from '../assets/icon3.jpg';
import icon4 from '../assets/icon4.jpg';
import icon5 from '../assets/icon5.jpg';

const cards = [
    { id: 1, img: icon1 },
    { id: 2, img: icon2 },
    { id: 3, img: icon3 },
    { id: 4, img: icon4 },
    { id: 5, img: icon5 },
];

const ScrollStack = () => {
    const containerRef = useRef(null);
    const [progress, setProgress] = useState(0);

    const handleScroll = () => {
        if (!containerRef.current) return;
        const { top, height } = containerRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Calculate progress based on how much of the container has been scrolled
        // Start counting when the top of the container hits the top of the viewport
        // (or slightly before/after depending on desired effect)
        const start = 0; // When component top is at viewport top
        const end = height - windowHeight; // Total scrollable distance

        // Current scroll position relative to the start of the component
        const currentScroll = -top;

        let p = currentScroll / end;
        if (p < 0) p = 0;
        if (p > 1) p = 1;

        setProgress(p);
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="scroll-stack-container" ref={containerRef}>
            <div className="sticky-wrapper">
                <div className="content-grid">
                    {/* Left Column: Text */}
                    <div className="text-column" style={{ opacity: progress > 0.1 ? 1 : 0, transition: 'opacity 0.5s ease' }}>
                        <h2 className="title">
                            BMW investit le<br />
                            défilé renault®.
                        </h2>
                        <p className="description">
                            Un lieu d'émotions et de<br />
                            partage qui célèbre<br />
                            <strong>BMW Car :</strong><br />
                            <span className="highlight">intemporelle,</span><br />
                            <span className="faded">audacieuse et humaine.</span>
                        </p>
                    </div>

                    {/* Right Column: Stacking Cards */}
                    <div className="cards-column">
                        <div className="card-stack">
                            {cards.map((card, index) => {
                                // Calculate individual card progress
                                // Distinct 1-by-1 appearance
                                const stepSize = 1 / cards.length;
                                const cardStart = index * stepSize;
                                const cardEnd = cardStart + stepSize;

                                let cardProgress = (progress - cardStart) / (cardEnd - cardStart);
                                if (cardProgress < 0) cardProgress = 0;
                                if (cardProgress > 1) cardProgress = 1;

                                // Transform values
                                const translateY = 150 - (cardProgress * 150);
                                const opacity = cardProgress;
                                const scale = 0.9 + (cardProgress * 0.1);
                                // Reduced rotation for cleaner stacked look
                                const rotate = index % 2 === 0 ? 3 : -3;

                                return (
                                    <div
                                        key={card.id}
                                        className="stack-card"
                                        style={{
                                            transform: `translateY(${translateY}px) scale(${scale}) rotate(${rotate * cardProgress}deg)`,
                                            opacity: opacity,
                                            zIndex: index,
                                            // More overlap to keep stack compact despite large cards
                                            marginTop: index === 0 ? 0 : `-${index * 200}px`
                                        }}
                                    >
                                        <img src={card.img} alt={`Card ${index + 1}`} />
                                        <div className="card-overlay">
                                            <div className="heart-icon">♡</div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ScrollStack;
