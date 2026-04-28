// src/components/Contact.jsx
import { useState } from "react";

export default function Contact() {
 
  const [form, setForm] = useState({ nom: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault(); 
    alert("Message envoyé !");
    setForm({ nom: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="contact">
      <h2>Contact</h2>

      <div className="contact-wrapper">

        <div className="contact-info">
          <p>📍 CHICHAOUA,4100 NAHDA</p>
          <p>📞 +212678123450</p>
          <p>✉️ contact@hotel-lumiere.fr</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="nom"
            placeholder="Votre nom"
            value={form.nom}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="votre@email.com"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Votre message..."
            value={form.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Envoyer</button>
        </form>
      </div>
    </section>
  );
}