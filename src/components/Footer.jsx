// src/components/Footer.jsx
import React, { useState } from "react";
import "./Footer.css";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Merci pour votre inscription !");
    setEmail("");
  };

  return (
    <footer className="site-footer">
      <div className="container-fluid footer-content">

        {/* Top Section: Navigation & Newsletter */}
        <div className="row mb-5">
          {/* Left Navigation Columns */}
          <div className="col-lg-7">
            <div className="row">
              <div className="col-md-4 mb-4">
                <h4 className="footer-heading">le défilé renault®</h4>
                <ul className="footer-list">
                  <li><a href="#">accueil</a></li>
                  <li><a href="#">le défilé renault®</a></li>
                  <li><a href="#">histoire du 53</a></li>
                  <li><a href="#">infos pratiques</a></li>
                  <li><a href="#">plan du défilé</a></li>
                </ul>
              </div>
              <div className="col-md-4 mb-4">
                <h4 className="footer-heading">le café</h4>
                <ul className="footer-list">
                  <li><a href="#">découvrir le café</a></li>
                  <li><a href="#">réserver une table</a></li>
                </ul>
              </div>
              <div className="col-md-4 mb-4">
                <h4 className="footer-heading">événements</h4>
                <ul className="footer-list">
                  <li><a href="#">événements à venir</a></li>
                  <li><a href="#">organiser un événement</a></li>
                </ul>
              </div>
            </div>

            {/* Second Row of Navigation */}
            <div className="row mt-4">
              <div className="col-md-4 mb-4">
                <h4 className="footer-heading">boutique the originals</h4>
                <ul className="footer-list">
                  <li><a href="#">découvrir la boutique</a></li>
                </ul>
              </div>
              <div className="col-md-4 mb-4">
                <h4 className="footer-heading">voitures à vivre</h4>
                <ul className="footer-list">
                  <li><a href="#">la gamme renault</a></li>
                  <li><a href="#">contacter un conseiller *</a></li>
                  <li><a href="#">réserver un essai *</a></li>
                </ul>
              </div>
              <div className="col-md-4 mb-4">
                <h4 className="footer-heading">univers renault</h4>
                <ul className="footer-list">
                  <li><a href="#">The Originals Museum</a></li>
                  <li><a href="#">The Originals Store</a></li>
                  <li><a href="#">renault.fr</a></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Section: Newsletter & Social */}
          <div className="col-lg-5 ps-lg-5">
            <div className="newsletter-section mb-5">
              <h3 className="newsletter-title">restons connectés</h3>
              <p className="newsletter-text">
                soyez les premiers informés des actualités du défilé renault®
              </p>
              <p className="small text-muted mb-3">
                vous serez redirigé sur renault.fr pour vous inscrire aux actualités
              </p>
              <a href="#" className="btn btn-newsletter">
                inscrivez-vous
              </a>
            </div>

            <div className="social-section">
              <h4 className="footer-heading mb-3">le défilé renault®</h4>
              <div className="social-icons">
                <a href="#" className="social-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951" />
                  </svg>
                </a>
                <a href="#" className="social-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.047-1.096-.047-3.232 0-2.136.009-2.388.047-3.231.036-.78.166-1.203.275-1.485a2.5 2.5 0 0 1 .598-.92c.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
                  </svg>
                </a>
                <a href="#" className="social-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Text Section */}
        <div className="legal-text-section mt-5 border-top pt-4">
          <p className="legal-note mb-4">* En cliquant sur ce lien, vous serez redirigé sur le site de Renault. ↑</p>

          <div className="legal-block text-muted small">
            <p>Gamme Renault 5 E-Tech électrique : consommation min/max (kWh/100 km) : 14,9/15,5. Émissions de CO2 : 0 à l'usage, hors pièces d'usure. Jusqu'à 410 km d'autonomie WLTP. Worldwide harmonized Light vehicles Test Procedures (La procédure d'essai mondiale harmonisée pour les véhicules légers), selon version et équipements.</p>
            <p>Gamme Renault 4 E-Tech électrique : consommation min/max (kWh/100 km) : 14,7/16,6. Émissions de CO2 : 0 à l'usage, hors pièces d'usure. Jusqu'à 400 kilomètres d'autonomie WLTP. Worldwide harmonized Light vehicles Test Procedures (La procédure d'essai mondiale harmonisée pour les véhicules légers), selon version et équipements.</p>
            <p>Gamme Renault Megane E-Tech électrique : consommation min/max (kWh/100 km) : 15,3/16,1. Émissions de CO2 : 0 à l'usage, hors pièces d'usure. Jusqu'à 470 kilomètres d'autonomie WLTP. Worldwide harmonized Light vehicles Test Procedures (La procédure d'essai mondiale harmonisée pour les véhicules légers), selon version et équipements.</p>
            <p>Gamme Renault Scenic E-Tech électrique : consommation min/max (kWh/100 km) : 16,3/17,2. Émissions de CO2 : 0 à l'usage, hors pièces d'usure. Jusqu'à 625 kilomètres d'autonomie WLTP. Worldwide harmonized Light vehicles Test Procedures (La procédure d'essai mondiale harmonisée pour les véhicules légers), selon version et équipements.</p>
            <p>Gamme Nouveau Renault Espace : consommations mixtes min/max (l/100 km) (procédure WLTP) : 4,6/?. Émissions CO2 min/max (g/km) (procédure WLTP) : 105/?. WLTP Worldwide harmonized Light vehicles Test Procedures (La procédure d'essai mondiale harmonisée pour les véhicules légers).</p>
            <p>Gamme Nouveau Renault Austral : consommations mixtes min/max (l/100 km) (procédure WLTP) : 4,7/?. Émissions CO2 min/max (g/km) (procédure WLTP) : 105/?. WLTP Worldwide harmonized Light vehicles Test Procedures (La procédure d'essai mondiale harmonisée pour les véhicules légers).</p>
            <p>Gamme Renault Rafale : consommations mixtes min/max (l/100 km) (procédure WLTP) : 4,7/?. Émissions CO2 min/max (g/km) (procédure WLTP) : 105/?. WLTP Worldwide harmonized Light vehicles Test Procedures (La procédure d'essai mondiale harmonisée pour les véhicules légers).</p>
            <p>Au quotidien, prenez les transports en commun #SeDéplacerMoinsPolluer</p>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom mt-5 pt-4">
          <div className="row align-items-end">
            <div className="col-md-4">
              <img src="/images/logo_renault_white.png" alt="Renault" className="footer-logo mb-2" style={{ height: '30px' }} />
              {/* Fallback text if logo missing */}
              <p className="mb-0 fw-bold">le défilé renault®</p>
              <p className="footer-address mb-0">53 champs-élysées, paris</p>
              <p className="footer-copyright mb-0 text-muted">© renault 2025</p>
            </div>
            <div className="col-md-8 text-md-end">
              <div className="footer-bottom-links d-flex flex-wrap justify-content-end gap-3 mb-3">
                <a href="#">plan du site</a>
                <a href="#">informations légales</a>
                <a href="#">politique de confidentialité</a>
                <a href="#">utilisation des cookies</a>
                <a href="#">déclaration d'accessibilité</a>
                <a href="#">CGU</a>
                <a href="#">gérer mes cookies</a>
              </div>
              <div className="footer-lang-selector">
                <button className="btn btn-outline-light btn-sm">
                  🇫🇷 français <i className="bi bi-chevron-down ms-1"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

