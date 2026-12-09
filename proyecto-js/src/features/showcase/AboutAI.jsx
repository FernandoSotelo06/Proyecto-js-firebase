import { useReveal } from "../../hooks/useReveal";

const AI_TOPICS = [
  {
    id: "types",
    title: "Tipos de IA",
    items: [
      {
        label: "IA débil",
        detail:
          "Sistemas enfocados en tareas específicas sin conciencia propia, como asistentes virtuales.",
      },
      {
        label: "IA fuerte",
        detail:
          "Sistemas teóricos capaces de igualar cualquier capacidad cognitiva humana.",
      },
    ],
  },
  {
    id: "applications",
    title: "Aplicaciones clave",
    items: [
      { detail: "Diagnóstico médico asistido" },
      { detail: "Vehículos autónomos" },
      { detail: "Motores de recomendación" },
      { detail: "Procesamiento de lenguaje natural" },
    ],
  },
  {
    id: "challenges",
    title: "Desafíos y oportunidades",
    items: [
      { detail: "Ética y transparencia algorítmica" },
      { detail: "Mitigación de sesgos en datos" },
      { detail: "Transformación del empleo y automatización" },
      { detail: "Resolución de problemas globales complejos" },
    ],
  },
];

const handleCardPointerMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
};

const AboutAI = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section
      ref={ref}
      aria-labelledby="about-ai-title"
      className={`surface-card reveal ${isVisible ? "is-visible" : ""}`}
    >
      <div className="section-header">
        <h2 id="about-ai-title">¿Qué es la Inteligencia Artificial?</h2>
        <p className="section-description">
          La Inteligencia Artificial (IA) es un campo de la informática que
          desarrolla sistemas capaces de realizar tareas que normalmente
          requieren inteligencia humana: razonamiento, aprendizaje, comprensión
          del lenguaje, percepción visual y toma de decisiones.
        </p>
      </div>

      <div className="info-grid">
        {AI_TOPICS.map((topic) => (
          <article
            key={topic.id}
            className="info-card spotlight-card"
            onPointerMove={handleCardPointerMove}
          >
            <h3>{topic.title}</h3>
            <ul className="info-list">
              {topic.items.map((item) => (
                <li key={item.detail}>
                  {item.label ? (
                    <>
                      <strong>{item.label}:</strong> {item.detail}
                    </>
                  ) : (
                    item.detail
                  )}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default AboutAI;
