import ChambreCard from "./ChambreCard";

const chambres = [
{
id: 1,
nom: "Suite Deluxe",
image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600",
prix: "500DH",
description: "Vue sur la Seine, lit king-size, salle de bain en marbre.",
},
{
id: 2,
nom: "Chambre Standard",
image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600",
prix: "150DH",
description: "Chambre élégante avec vue jardin et lit double.",
},
{
id: 3,
nom: "Suite Familiale",
image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600",
prix: "250DH",
description: "Deux chambres communicantes, vue panoramique sur Paris.",
},
];

export default function Chambres() {
return (
<section id="chambres" className="chambres">
<h2>Nos Chambres</h2>
<div className="chambres-grid">
{chambres.map((chambre) => (
<ChambreCard
key={chambre.id}
nom={chambre.nom}
image={chambre.image}
prix={chambre.prix}
description={chambre.description}
/>
))}
</div>
</section>
);
}

