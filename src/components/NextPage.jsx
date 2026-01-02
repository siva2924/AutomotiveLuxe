import React from 'react';
import './NextPage.css';
import icon6 from '../assets/icon6.jpg';
import ScrollStack from './ScrollStack';
import EnCeMoment from './EnCeMoment';
import CollectionClio from './CollectionClio';
import RenaultClioALAffiche from './RenaultClioALAffiche';

import Header from './Header';

const NextPage = () => {
    return (
        <div className="next-page">
            <Header />
            {/* Banner Section */}
            <section className="cliorama-banner">
                <div
                    className="banner-background"
                    style={{ backgroundImage: `url(${icon6})` }}
                ></div>
                <div className="banner-overlay"></div>
                <div className="banner-content">
                    <h1 className="banner-title">
                        <span className="banner-subtitle">LE DÉFI</span>
                        BMW CAR
                    </h1>
                </div>
            </section>

            {/* Scroll Animation Section */}
            <ScrollStack />

            {/* En Ce Moment Section */}
            <EnCeMoment />

            <CollectionClio />

            <RenaultClioALAffiche />
        </div>
    );
};

export default NextPage;
