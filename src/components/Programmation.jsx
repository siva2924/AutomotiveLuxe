import React from "react";
import "./Programmation.css";
import cliorama from "../assets/cliorama.png";
import kissSpot from "../assets/kiss_spot.png";
import vintage1 from "../assets/vintage_renault_1.png";
import vintage2 from "../assets/vintage_renault_2.png";
import vintage3 from "../assets/vintage_renault_3.png";

const programs = [
    {
        id: 1,
        title: "CLIORAMA",
        date: "08 nov. - 05 avr.",
        image: cliorama,
        tag: "expériences",
    },
    {
        id: 2,
        title: "KISS SPOT",
        date: "08 nov. - 05 avr.",
        image: kissSpot,
        tag: "expériences",
    },
    {
        id: 3,
        title: "LE DÉFILÉ",
        date: "16 nov. - 31 déc.",
        image: vintage1,
        tag: "évènement",
    },
    {
        id: 4,
        title: "LETTRE D'AMOUR",
        date: "Permanent",
        image: vintage2,
        tag: "culture",
    },
    {
        id: 5,
        title: "R5 REVOLUTION",
        date: "Prochainement",
        image: vintage3,
        tag: "lancement",
    },
    {
        id: 6,
        title: "VINTAGE VIBES",
        date: "12 jan. - 28 fév.",
        image: cliorama,
        tag: "exposition",
    },
    {
        id: 7,
        title: "FUTURE IS NEON",
        date: "01 mars - 15 avr.",
        image: kissSpot,
        tag: "art",
    },
    {
        id: 8,
        title: "ATELIER CREATIF",
        date: "Tous les week-ends",
        image: vintage1,
        tag: "atelier",
    },
    {
        id: 9,
        title: "RENAULT SPORT",
        date: "Permanent",
        image: vintage2,
        tag: "sport",
    },
    {
        id: 10,
        title: "SOUND OF SILENCE",
        date: "10 mai - 20 juin",
        image: vintage3,
        tag: "concert",
    },
];

export default function Programmation() {
    return (
        <section className="programmation">
            <div className="container-fluid">
                <h2 className="prog-title">programmation</h2>

                <div className="prog-scroll-wrapper">
                    <div className="prog-scroll-track">
                        {/* Manual scroll - no duplicate needed */}
                        {programs.map((prog, index) => (
                            <div key={index} className="prog-card">
                                <div className="prog-image-wrapper">
                                    <img src={prog.image} alt={prog.title} />
                                    <span className="prog-tag">{prog.tag}</span>
                                </div>
                                <div className="prog-footer">
                                    <div className="prog-date-badge">
                                        <span>{prog.date.split(" - ")[0]}</span>
                                        {prog.date.split(" - ")[1] && <span>{prog.date.split(" - ")[1]}</span>}
                                    </div>
                                    <div className="prog-info">
                                        <h3>{prog.title}</h3>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
