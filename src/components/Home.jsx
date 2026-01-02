
import React from 'react';
import Header from "./Header";
import Hero from "./Hero";
import BmwAutoScroll from './BmwAutoScroll';
import Events from "./Events";
import Visit from "./Visit";
import Cafe from "./Cafe";
import History from "./History";

import Store from "./Store";
import Cars from "./Cars";
import Services from "./Services";
import SocialBanner from "./SocialBanner";
import Footer from "./Footer";

const Home = () => {
    return (
        <>
            <Header />
            <Hero />
            <BmwAutoScroll />
            <Events />

            <Visit />
            <Cafe />
            <History />
            <Store />
            <Cars />
            <Services />
            <SocialBanner />
        </>
    );
};

export default Home;
