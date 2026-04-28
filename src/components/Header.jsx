// src/components/Header.jsx
import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      
      <div className="logo">
        <span>🏨</span>
        <span>Hôtel Lumière</span>
      </div>

      
      <nav>
        <a href="#accueil">Accueil</a>
        <a href="#services">Services</a>
        <a href="#chambres">Chambres</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}