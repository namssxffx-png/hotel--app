
export default function ChambreCard({ nom, image, prix, description }) {
return (
<div className="chambre-card">
<div className="chambre-img-wrap">
<img src={image} alt={nom} className="chambre-img" />
<span className="chambre-badge">{prix} / nuit</span>
</div>
<div className="chambre-body">
<h3 className="chambre-nom">{nom}</h3>
<p className="chambre-desc">{description}</p>
<button className="chambre-btn">Réserver</button>
</div>
</div>
);
}
