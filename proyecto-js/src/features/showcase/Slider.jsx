import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

const SLIDES = [
  {
    src: "/images/foto-ia-1.jpg",
    alt: "Representación visual de redes neuronales e inteligencia artificial",
  },
  {
    src: "/images/foto-ia-2.jpg",
    alt: "Ilustración futurista sobre automatización y aprendizaje automático",
  },
  {
    src: "/images/foto-ia-3.jpg",
    alt: "Concepto de interacción humano-máquina con inteligencia artificial",
  },
];

const Slider = () => {
  const swiperRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const toggleAutoplay = () => {
    const swiper = swiperRef.current;
    if (!swiper?.autoplay) return;

    if (isPaused) {
      swiper.autoplay.start();
      setIsPaused(false);
    } else {
      swiper.autoplay.stop();
      setIsPaused(true);
    }
  };

  return (
    <section aria-label="Galería destacada" className="slider-wrapper">
      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 4500,
          disableOnInteraction: true,
        }}
      >
        {SLIDES.map((slide, index) => (
          <SwiperSlide key={slide.src}>
            <img
              src={slide.src}
              alt={slide.alt}
              className="slider-image"
              {...{ fetchpriority: index === 0 ? "high" : "low" }}
              loading={index === 0 ? "eager" : "lazy"}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        type="button"
        onClick={toggleAutoplay}
        className="slider-autoplay-btn"
        aria-label={
          isPaused
            ? "Reanudar reproducción automática"
            : "Pausar reproducción automática"
        }
      >
        {isPaused ? "Reanudar" : "Pausar"}
      </button>
    </section>
  );
};

export default Slider;
