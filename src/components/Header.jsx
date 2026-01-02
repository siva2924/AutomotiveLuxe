
import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import bmwLogo from '../assets/bmw_logo_new.jpg';

const Header = () => {
    return (
        <header className="header">
            <div className="header-container">
                <Link to="/next-page" className="logo-link">
                    <img src={bmwLogo} alt="BMW Logo" className="bmw-logo" />
                </Link>
            </div>
        </header>
    );
};

export default Header;
