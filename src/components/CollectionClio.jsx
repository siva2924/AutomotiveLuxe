import React from 'react';
import './CollectionClio.css';

// Importing all images as requested
import icon1 from '../assets/icon1.jpg';
import icon2 from '../assets/icon2.jpg';
import icon3 from '../assets/icon3.jpg';
import icon4 from '../assets/icon4.jpg';
import icon5 from '../assets/icon5.jpg';
import icon6 from '../assets/icon6.jpg';
import icon7 from '../assets/icon7.jpg';
import icon8 from '../assets/icon8.jpg';
import icon9 from '../assets/icon9.jpg';
import icon10 from '../assets/icon10.jpg';
import coffee from '../assets/coffee_tall.png';
import cocktail from '../assets/cocktail.jpg';
import clio5 from '../assets/icon9.jpg'; // Using as a placeholder for the side logo

const CollectionClio = () => {
    // Split images into two columns for the scrolling effect
    const column1Images = [icon1, icon2, icon3, icon4, icon5, coffee];
    const column2Images = [icon6, icon7, icon8, icon9, icon10, cocktail];

    // Function to duplicate images for seamless loop
    const getSeamlessIds = (imgs) => [...imgs, ...imgs];

    return (
        <section className="collection-clio-section">
            <div className="collection-content">
                <div className="collection-left">
                    <div className="collection-logo-wrapper">
                        {/* Using text or placeholder logo based on screenshot style */}
                        <img src={clio5} alt="The Originals" className="collection-logo" />
                    </div>
                    <h2 className="collection-title">découvrez la collection Clio</h2>
                    <p className="collection-text">
                        Tout l'univers Renault à portée de clic sur<br />
                        The Originals Store
                    </p>
                </div>

                <div className="collection-right">
                    <div className="scroll-column column-up">
                        <div className="scroll-track">
                            {getSeamlessIds(column1Images).map((img, index) => (
                                <div key={`col1-${index}`} className="collection-card">
                                    <img src={img} alt={`Collection item ${index}`} />
                                    <div className="card-price-tag">
                                        <span>Miniature Renault Clio</span>
                                        <strong>30,00 €</strong>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="scroll-column column-down">
                        <div className="scroll-track">
                            {getSeamlessIds(column2Images).map((img, index) => (
                                <div key={`col2-${index}`} className="collection-card">
                                    <img src={img} alt={`Collection item ${index}`} />
                                    <div className="card-price-tag">
                                        <span>T-Shirt Vintage</span>
                                        <strong>45,00 €</strong>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CollectionClio;
