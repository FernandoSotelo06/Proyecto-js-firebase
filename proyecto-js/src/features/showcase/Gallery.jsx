import { useRef, useState } from "react";
import { useReveal } from "../../hooks/useReveal";

const GALLERY_IMAGES = [
  {
    src: "/images/foto-1.jpg",
    title: "Asistencia inteligente",
    tag: "Automatización",
    alt: "Robot humanoide trabajando con computadora portátil",
  },
  {
    src: "/images/foto-2.png",
    title: "Redes globales de datos",
    tag: "Infraestructura",
    alt: "Representación de procesamiento global de datos ordenados",
  },
  {
    src: "/images/foto-3.jpg",
    title: "Visión por computadora",
    tag: "Reconocimiento",
    alt: "Mosaico de imágenes analizadas por sistemas de visión artificial",
  },
  {
    src: "/images/foto-4.jpg",
    title: "Arquitectura neuronal",
    tag: "Deep Learning",
    alt: "Silueta digital conectada mediante nodos neuronales luminosos",
  },
  {
    src: "/images/foto-5.jpg",
    title: "Interacción humano-IA",
    tag: "Robótica",
    alt: "Rostro cibernético con circuitos integrados de inteligencia artificial",
  },
  {
    src: "/images/foto-6.jpg",
    title: "IA generativa conversacional",
    tag: "Lenguaje natural",
    alt: "Monitor con interfaz de asistente conversacional de inteligencia artificial",
  },
];

const Gallery = () => {
  const { ref, isVisible } = useReveal();
  const dialogRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const openLightbox = (image) => {
    setSelectedImage(image);
    dialogRef.current?.showModal();
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
  };

  const handleDialogClick = (e) => {
    if (e.target === dialogRef.current) {
      closeLightbox();
    }
  };

  return (
    <section
      ref={ref}
      aria-labelledby="gallery-title"
      className={`surface-card reveal ${isVisible ? "is-visible" : ""}`}
    >
      <div className="section-header">
        <h2 id="gallery-title">Galería Visual</h2>
        <p className="section-description">
          Colección de imágenes y conceptos aplicados de Inteligencia Artificial.
          Haz clic en cualquier tarjeta para ampliarla.
        </p>
      </div>

      <div className="gallery-grid">
        {GALLERY_IMAGES.map((image) => (
          <button
            key={image.src}
            type="button"
            onClick={() => openLightbox(image)}
            className="gallery-card"
            aria-label={`Ampliar imagen: ${image.title}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              className="gallery-image"
            />
            <span className="gallery-caption">
              <span className="gallery-tag">{image.tag}</span>
              <span className="gallery-title">{image.title}</span>
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="gallery-dialog"
        aria-labelledby="lightbox-title"
        onClick={handleDialogClick}
      >
        {selectedImage && (
          <div className="gallery-dialog-body">
            <div className="gallery-dialog-header">
              <div>
                <span className="gallery-tag">{selectedImage.tag}</span>
                <h3 id="lightbox-title">{selectedImage.title}</h3>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                className="btn-icon"
                aria-label="Cerrar vista ampliada"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="gallery-dialog-image"
            />
            <p className="section-description">{selectedImage.alt}</p>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default Gallery;
