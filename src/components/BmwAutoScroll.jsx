import React from "react";
import "./BmwAutoScroll.css";
import icon1 from "../assets/icon1.jpg";
import icon2 from "../assets/icon2.jpg";
import icon3 from "../assets/icon3.jpg";
import icon4 from "../assets/icon4.jpg";
import icon5 from "../assets/icon5.jpg";
import icon6 from "../assets/icon6.jpg";
import icon7 from "../assets/icon7.jpg";
import icon8 from "../assets/icon8.jpg";
import icon9 from "../assets/icon9.jpg";
import icon10 from "../assets/icon10.jpg";

const scrollImages = [
  icon1, icon2, icon3, icon4, icon5,
  icon6, icon7, icon8, icon9, icon10,
  icon1, icon2, icon3, icon4, icon5, // Repeat for seamless scroll
];

export default function BmwAutoScroll() {
  return (
    <div className="bmw-wrapper">
      {/* Row 1: Scroll Left */}
      <div className="bmw-track start-left">
        {scrollImages.map((img, index) => (
          <div className="bmw-card" key={`row1-${index}`}>
            <img src={img} alt="Scroll Item" />
          </div>
        ))}
      </div>

      {/* Row 2: Scroll Right */}
      <div className="bmw-track start-right">
        {scrollImages.map((img, index) => (
          <div className="bmw-card" key={`row2-${index}`}>
            <img src={img} alt="Scroll Item" />
          </div>
        ))}
      </div>
    </div>
  );
}
