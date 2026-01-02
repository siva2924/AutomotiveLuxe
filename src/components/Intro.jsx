import React, { useState, useEffect } from "react";
import "./Intro.css";
// Import video from assets
import video1 from "../assets/video1.mp4";

export default function Intro({ onShrinkEnd, onComplete }) {
    const [animStyle, setAnimStyle] = useState({}); // Default empty (fullscreen)
    const [isZooming, setIsZooming] = useState(false);
    const [isHidden, setIsHidden] = useState(false);

    useEffect(() => {
        // 1. Wait 17 seconds
        const timer = setTimeout(() => {
            startTransition();
        }, 17000);

        return () => clearTimeout(timer);
    }, []);

    const startTransition = () => {
        // 2. Find the target card
        const target = document.getElementById("intro-target-card");

        if (target) {
            const rect = target.getBoundingClientRect();

            // 3. Set styles to match the target card
            setAnimStyle({
                position: 'fixed', // Ensure it stays fixed relative to viewport
                top: `${rect.top}px`,
                left: `${rect.left}px`,
                width: `${rect.width}px`,
                height: `${rect.height}px`,
                zIndex: 9999 // Keep it on top
            });
            setIsZooming(true);

            // 4. Wait for zoom animation (0.8s) to finish
            setTimeout(() => {
                // Signal App to reveal content
                if (onShrinkEnd) onShrinkEnd();

                // Wait a moment for content to be visible underneath (optional overlap)
                // Then remove intro 
                setTimeout(() => {
                    setIsHidden(true);
                    setTimeout(onComplete, 200);
                }, 100);

            }, 800);

        } else {
            // Fallback if card not found
            if (onShrinkEnd) onShrinkEnd();
            setIsHidden(true);
            setTimeout(onComplete, 1000);
        }
    };

    return (
        <div
            className={`intro-overlay ${isZooming ? "zooming" : ""} ${isHidden ? "hidden" : ""}`}
            style={isZooming ? animStyle : {}} // Apply dynamic styles only when zooming
        >
            <video
                className="intro-video"
                src={video1}
                autoPlay
                muted
                loop
                playsInline
            />
        </div>
    );
}
