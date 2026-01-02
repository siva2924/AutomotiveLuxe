import React from 'react';
import './PremiumGlobal.css';
import './DetailFeature.css';

// Importing specific icons as requested
import img1 from '../assets/icon7.jpg';
import img2 from '../assets/icon8.jpg';
import img3 from '../assets/icon9.jpg';
import img4 from '../assets/icon10.jpg';

const features = [
    { id: 1, title: "Icon Series 7", desc: "A glimpse into the future of automotive design.", image: img1 },
    { id: 2, title: "Icon Series 8", desc: "Performance woven into every fiber.", image: img2 },
    { id: 3, title: "Icon Series 9", desc: "The pinnacle of comfort and speed.", image: img3 },
    { id: 4, title: "Icon Series 10", desc: "Precision engineering for the road.", image: img4 }
];

const DetailFeature = () => {
    // Duplicate for infinite scroll loop
    const displayFeatures = [...features, ...features];

    return (
        <section className="detail-container">
            <div style={{
                position: 'relative',
                zIndex: 10,
                background: '#111',
                padding: '4rem 2rem 2rem 2rem',
                textAlign: 'center',
            }}>
                <h2 style={{ fontSize: '3rem', textTransform: 'uppercase', letterSpacing: '5px', color: '#fff' }}>Engineering Art</h2>
            </div>

            <div className="banner-track">
                {displayFeatures.map((item, index) => (
                    <div key={`${item.id}-${index}`} className="feature-item">
                        <div className="feature-img-wrap">
                            <img src={item.image} alt={item.title} />
                        </div>
                        <div className="feature-overlay">
                            <h3 className="feature-title">{item.title}</h3>
                            <p className="feature-desc">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default DetailFeature;
