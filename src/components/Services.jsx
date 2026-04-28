
import ServiceCard from "./ServiceCard";

const services = [
{ id: 1, nom: "Spa & Bien-être", image: "♨️" },
{ id: 2, nom: "Restaurant Gastronomique", image: "🍽️" },
{ id: 3, nom: "Wi-Fi Haut Débit", image: "📶" },
{ id: 4, nom: "Piscine Intérieure", image: "🏊" },
{ id: 5, nom: "Parking Privé", image: "🚗" },
{ id: 6, nom: "Room Service 24h", image: "🛎️" },
];

export default function Services() {
return (
<section id="services" className="services">
<h2>Nos Services</h2>
<div className="services-grid">
{services.map((service) => (
<ServiceCard
key={service.id}
nom={service.nom}
image={service.image}
/>
))}
</div>
</section>
);
}


