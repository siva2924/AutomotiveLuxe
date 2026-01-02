import React, { useState, useEffect } from 'react';
import './PremiumGlobal.css';
import { Link } from 'react-router-dom';

const navStyles = {
    nav: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        padding: '1.5rem 3rem',
        display: 'grid', // Using Grid for perfect 3-column layout
        gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'center',
        zIndex: 1000,
        transition: 'all 0.6s cubic-bezier(0.19, 1, 0.22, 1)',
        color: '#fff'
    },
    hidden: {
        opacity: 0,
        pointerEvents: 'none',
        background: 'transparent',
        backdropFilter: 'none',
        borderBottom: '1px solid transparent'
    },
    visible: {
        opacity: 1,
        pointerEvents: 'auto',
        background: 'rgba(5, 5, 5, 0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)'
    },
    top: {
        background: 'transparent',
        backdropFilter: 'none',
        opacity: 1, // Ensure fully visible at top
        pointerEvents: 'auto',
        padding: '2rem 3rem',
        borderBottom: '1px solid transparent'
    },

    // LEFT: Brand
    brandGroup: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        textDecoration: 'none',
        justifySelf: 'start' // Push to far left
    },
    logoImg: {
        height: '32px',
        width: 'auto',
        objectFit: 'contain'
    },
    logoText: {
        fontSize: '1.2rem',
        fontWeight: '700',
        letterSpacing: '3px',
        textTransform: 'uppercase',
        color: '#fff',
        lineHeight: 1
    },

    // CENTER: Links
    links: {
        display: 'flex',
        gap: '3rem',
        listStyle: 'none',
        margin: 0,
        padding: 0,
        justifySelf: 'center' // Dead center
    },
    linkItem: {
        fontSize: '0.8rem',
        fontWeight: '500',
        textTransform: 'uppercase',
        letterSpacing: '2px',
        cursor: 'pointer',
        position: 'relative',
        opacity: 0.9,
        transition: 'opacity 0.3s'
    },

    // RIGHT: Reserve
    reserveBtn: {
        fontSize: '0.85rem',
        border: '1px solid rgba(255,255,255,0.5)',
        padding: '0.6rem 2rem',
        borderRadius: '50px',
        cursor: 'pointer',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        transition: 'all 0.3s ease',
        background: 'transparent',
        justifySelf: 'end' // Push to far right
    }
};

const AnimatedNavbar = () => {
    const [hidden, setHidden] = useState(false);
    const [atTop, setAtTop] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY < 50) {
                setAtTop(true);
                setHidden(false);
            } else {
                setAtTop(false);
                if (currentScrollY > lastScrollY && currentScrollY > 100) {
                    setHidden(true);
                } else {
                    setHidden(false);
                }
            }
            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    let currentStyle = { ...navStyles.nav };
    if (atTop) {
        currentStyle = { ...currentStyle, ...navStyles.top };
    } else if (hidden) {
        currentStyle = { ...currentStyle, ...navStyles.hidden };
    } else {
        currentStyle = { ...currentStyle, ...navStyles.visible };
    }

    return (
        <nav style={currentStyle}>
            {/* LEFT: Logo & Name */}
            <Link to="/" style={navStyles.brandGroup}>
                <span style={navStyles.logoText}>
                    Automotive<span style={{ fontWeight: 300 }}>Luxe</span>
                </span>
            </Link>

            {/* CENTER: Navigation Links */}
            <ul style={navStyles.links}>
                {['Models', 'Heritage', 'Performance', 'Experience'].map((item) => (
                    <li key={item} style={navStyles.linkItem} className="nav-link">
                        {item}
                    </li>
                ))}
            </ul>

            {/* RIGHT: Action Button */}
            <div
                style={navStyles.reserveBtn}
                onMouseOver={(e) => {
                    e.currentTarget.style.background = '#fff';
                    e.currentTarget.style.color = '#000';
                }}
                onMouseOut={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = '#fff';
                }}
            >
                Reserve
            </div>
        </nav>
    );
};

export default AnimatedNavbar;
