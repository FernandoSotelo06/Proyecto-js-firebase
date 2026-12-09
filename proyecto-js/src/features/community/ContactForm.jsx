import { useState } from "react";
import { db } from "../../config/firebase";
import { collection, addDoc } from "firebase/firestore";
import StatusBanner from "../../components/ui/StatusBanner";
import { useReveal } from "../../hooks/useReveal";

const ContactForm = () => {
  const { ref, isVisible } = useReveal();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", text: "" });
    setSubmitting(true);

    try {
      await addDoc(collection(db, "contactMessages"), {
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        timestamp: new Date(),
      });

      setName("");
      setEmail("");
      setMessage("");
      setStatus({
        type: "success",
        text: "Mensaje enviado correctamente. Gracias por escribirnos.",
      });
    } catch (error) {
      console.error("Error al enviar el mensaje:", error);
      setStatus({
        type: "error",
        text: "Error al enviar el mensaje. Inténtalo de nuevo.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      ref={ref}
      aria-labelledby="contact-title"
      className={`surface-card contact-card reveal ${isVisible ? "is-visible" : ""}`}
    >
      <div className="section-header">
        <h2 id="contact-title">Contáctanos</h2>
        <p className="section-description">
          ¿Tienes dudas o sugerencias sobre el portal? Envíanos un mensaje
          directo.
        </p>
      </div>

      <StatusBanner type={status.type} message={status.text} />

      <form onSubmit={handleSubmit} className="form-stack">
        <div className="field-group">
          <label htmlFor="contact-name" className="field-label">
            Nombre
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Tu nombre completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="field-control"
          />
        </div>

        <div className="field-group">
          <label htmlFor="contact-email" className="field-label">
            Correo electrónico
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="field-control"
          />
        </div>

        <div className="field-group">
          <label htmlFor="contact-message" className="field-label">
            Mensaje
          </label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="¿En qué podemos ayudarte?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            className="field-control"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn-primary"
        >
          {submitting ? "Enviando..." : "Enviar mensaje"}
        </button>
      </form>
    </section>
  );
};

export default ContactForm;
