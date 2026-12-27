import { UseContextMainPage } from "../../../Context/ContextMainPage";
import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type ModalImage = { src: string; alt: string };
export type TechItem = { name: string; icon: ReactNode };

export function ModalCarousel({ images }: { images: ModalImage[] }) {
  const { t } = UseContextMainPage();
  const [index, setIndex] = useState(0);

  if (images.length === 1) {
    return (
      <div className="modal-gallery">
        <div className="modal-gallery-frame">
          <img src={images[0].src} alt={images[0].alt} />
        </div>
      </div>
    );
  }

  const current = images[index];
  const move = (step: number) => setIndex((index + step + images.length) % images.length);

  return (
    <div className="modal-gallery" role="group" aria-label={t("Galería de capturas", "Screenshot gallery")}>
      <div className="modal-gallery-frame">
        <img src={current.src} alt={current.alt} />
      </div>
      <div className="modal-gallery-controls">
        <button
          type="button"
          className="modal-gallery-button"
          onClick={() => move(-1)}
          aria-label={t("Imagen anterior", "Previous image")}
        >
          <ChevronLeft size={16} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="modal-gallery-button"
          onClick={() => move(1)}
          aria-label={t("Imagen siguiente", "Next image")}
        >
          <ChevronRight size={16} aria-hidden="true" />
        </button>
        <span className="modal-gallery-counter" aria-live="polite">
          {index + 1} / {images.length}
        </span>
      </div>
    </div>
  );
}

export function TechStack({ items }: { items: TechItem[] }) {
  const { t } = UseContextMainPage();
  return (
    <section className="modal-section">
      <h2 className="modal-section-title">{t("Tecnologías", "Technologies")}</h2>
      <ul className="modal-tech-list">
        {items.map((item) => (
          <li key={item.name}>
            <span className="modal-tech-icon" aria-hidden="true">{item.icon}</span>
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
