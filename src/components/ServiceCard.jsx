export default function ServiceCard({ nom, image }) {
return (
<div className="service-card">
<div className="service-icon">{image}</div>
<p className="service-nom">{nom}</p>
</div>
);
}