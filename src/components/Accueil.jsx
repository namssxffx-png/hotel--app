// src/components/Accueil.jsx
export default function Accueil() {
  return (
    <section id="accueil" className="accueil">
      <div className="accueil-overlay" />

      <div className="accueil-content">
        <h1>Hôtel <span>Lumière</span></h1>
        <a href="#chambres">Voir nos chambres</a>
      </div>
    </section>
  );
}