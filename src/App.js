import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.js';
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from "./components/Header";
import Home from "./components/Home";
import NextPage from "./components/NextPage"; // Import the next page component
import Footer from "./components/Footer";
import PremiumHome from "./components/PremiumHome";
import Intro from "./components/Intro";
import PremiumCarShowcase from "./components/PremiumCarShowcase";
import "./App.css";

export default function App() {
  // State to manage Intro visibility
  const [showIntro, setShowIntro] = useState(true);
  const [isContentVisible, setIsContentVisible] = useState(false); // Initially hidden

  return (
    <div className="app">
      {/* Show Intro Overlay if active */}
      {showIntro && (
        <Intro
          onShrinkEnd={() => setIsContentVisible(true)} // Reveal content after shrink
          onComplete={() => setShowIntro(false)}
        />
      )}

      {/* Main content wrapper with transition */}
      <div className={`app-content ${isContentVisible ? 'app-content-visible' : 'app-content-hidden'}`}>

        <main>
          <Routes>
            <Route path="/" element={<PremiumHome />} />
            <Route path="/classic-home" element={<Home />} />
            <Route path="/next-page" element={<NextPage />} />
            <Route path="/premium-showcase" element={<PremiumCarShowcase />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}
