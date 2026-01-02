import React, { useEffect, useRef } from 'react';
import './PremiumGlobal.css';
import './ShowcaseScroll.css';
import videoSrc1 from '../assets/video1.mp4';
import videoSrc2 from '../assets/video2.mp4';
import videoSrc3 from '../assets/video3.mp4';
import videoSrc4 from '../assets/video4.mp4';
import videoSrc5 from '../assets/video5.mp4';

// Game-Style Data with Stats
const cars = [
    { id: 1, model: "PHANTOM X", speed: "320 KM/H", rpm: "9000 RPM", type: "HYPER", video: videoSrc1 },
    { id: 2, model: "SPECTRE GT", speed: "290 KM/H", rpm: "8500 RPM", type: "TOURING", video: videoSrc2 },
    { id: 3, model: "CYBER RALLY", speed: "240 KM/H", rpm: "7800 RPM", type: "RALLY", video: videoSrc3 },
    { id: 4, model: "VORTEX 9", speed: "410 KM/H", rpm: "9500 RPM", type: "CONCEPT", video: videoSrc4 },
    { id: 5, model: "TITAN EVO", speed: "280 KM/H", rpm: "8200 RPM", type: "SPORT", video: videoSrc5 },
];

const ShowcaseScroll = () => {
    const containerRef = useRef(null);
    const sectionsRef = useRef([]);

    useEffect(() => {
        let animationFrameId;

        const handleScroll = () => {
            if (!containerRef.current) return;

            sectionsRef.current.forEach((section, index) => {
                if (!section) return;

                const rect = section.getBoundingClientRect();
                const nextSection = sectionsRef.current[index + 1];
                const viewportHeight = window.innerHeight;

                // --- MAG STACK LOGIC ---
                let scale = 1;
                let filter = 'brightness(1)';

                // If there is a next section covering this one
                if (nextSection) {
                    const nextRect = nextSection.getBoundingClientRect();
                    if (nextRect.top < viewportHeight) {
                        const progress = 1 - (nextRect.top / viewportHeight);
                        const safeProgress = Math.max(0, Math.min(1, progress));

                        // "Heavy" scale down
                        scale = 1 - (safeProgress * 0.15);
                        filter = `brightness(${1 - (safeProgress * 0.6)})`;
                    }
                }

                section.style.transform = `scale(${scale})`;
                section.style.filter = filter;

                // --- HUD ACTIVATION ---
                // Activate HUD when card is mainly in view (sticky top)
                // We use a simple class toggle based on position
                if (rect.top <= 0 && rect.bottom > viewportHeight * 0.5) {
                    section.classList.add('active-hud');
                    // Play video if paused? (Browsers handle autoplay usually, but good for robust logic)
                    const vid = section.querySelector('video');
                    if (vid && vid.paused) vid.play();
                } else {
                    section.classList.remove('active-hud');
                }
            });

            animationFrameId = requestAnimationFrame(handleScroll);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <div ref={containerRef} style={{ width: '100%', background: '#000', position: 'relative', zIndex: 10 }}>
            {/* Garage Header */}
            <div style={{ padding: '4rem', textAlign: 'center', background: '#000' }}>
                <h1 className="garage-title">GARAGE_SELECT</h1>
            </div>

            {cars.map((car, index) => (
                <div
                    key={car.id}
                    ref={el => sectionsRef.current[index] = el}
                    className="car-section-new"
                >
                    {/* 3D VIDEO BACKGROUND */}
                    <video
                        className="video-bg"
                        src={car.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                    />

                    {/* HUD OVERLAY */}
                    <div className="hud-overlay">
                        {/* Top Left: Model Info */}
                        <div className="hud-header">
                            <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>[ CLASS: {car.type} ]</span>
                            <h2 style={{ fontSize: '3rem', margin: '0.5rem 0 0 0' }}>{car.model}</h2>
                        </div>

                        {/* Bottom Right: Performance Stats */}
                        <div className="hud-specs">
                            <div className="hud-stat" style={{ transitionDelay: '0.1s' }}>
                                SPEED: {car.speed}
                            </div>
                            <div className="hud-stat" style={{ transitionDelay: '0.2s' }}>
                                ENGINE: {car.rpm}
                            </div>
                            <div className="hud-stat" style={{ transitionDelay: '0.3s' }}>
                                STATUS: ONLINE
                            </div>
                        </div>

                        {/* Center Decorative */}
                        <div style={{
                            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                            border: '1px solid rgba(255,255,255,0.1)', width: '60%', height: '60%', pointerEvents: 'none'
                        }}>
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '20px', height: '20px', borderTop: '2px solid #fff', borderLeft: '2px solid #fff' }}></div>
                            <div style={{ position: 'absolute', top: 0, right: 0, width: '20px', height: '20px', borderTop: '2px solid #fff', borderRight: '2px solid #fff' }}></div>
                            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '20px', height: '20px', borderBottom: '2px solid #fff', borderLeft: '2px solid #fff' }}></div>
                            <div style={{ position: 'absolute', bottom: 0, right: 0, width: '20px', height: '20px', borderBottom: '2px solid #fff', borderRight: '2px solid #fff' }}></div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ShowcaseScroll;
