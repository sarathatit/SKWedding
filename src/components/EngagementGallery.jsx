import { useEffect, useState } from "react";
import { memoryGallery } from "../data/memoryGallery";

export default function EngagementGallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const activeMemory =
    activeIndex === null ? null : memoryGallery[activeIndex];

  const showPrevious = () => {
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? memoryGallery.length - 1 : currentIndex - 1,
    );
  };

  const showNext = () => {
    setActiveIndex((currentIndex) =>
      currentIndex === memoryGallery.length - 1 ? 0 : currentIndex + 1,
    );
  };

  useEffect(() => {
    if (activeIndex === null) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex]);

  return (
    <section
      className="engagement-gallery"
      id="memories"
      aria-labelledby="memories-title"
    >
      <div className="engagement-gallery__intro">
        <p className="section-eyebrow">Engagement memories</p>
        <h2 id="memories-title">A sketchbook of our first celebration</h2>
        <p>
          These moments are treated as soft pencil-and-paper portraits with
          warm backgrounds, so the section feels crafted instead of like a
          plain photo album.
        </p>
      </div>

      <div className="memory-grid">
        {memoryGallery.map((memory, index) => (
          <article
            className={[
              "memory-card",
              `memory-card--${memory.size}`,
              memory.orientation === "portrait" ? "memory-card--portrait" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            key={memory.title}
          >
            <button
              className="memory-card__button"
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open ${memory.title} photo`}
            >
              <div className="memory-card__art">
                <img
                  src={memory.image}
                  alt={memory.title}
                  style={{ objectPosition: memory.focus }}
                />
              </div>
            </button>
            <p>{memory.title}</p>
          </article>
        ))}
      </div>

      {activeMemory ? (
        <div
          className="memory-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeMemory.title} photo preview`}
        >
          <button
            className="memory-lightbox__backdrop"
            type="button"
            aria-label="Close photo preview"
            onClick={() => setActiveIndex(null)}
          />
          <div className="memory-lightbox__content">
            <button
              className="memory-lightbox__close"
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo preview"
            >
              Close
            </button>
            <button
              className="memory-lightbox__nav memory-lightbox__nav--previous"
              type="button"
              onClick={showPrevious}
              aria-label="Previous photo"
            >
              Previous
            </button>
            <figure>
              <img
                src={activeMemory.image}
                alt={activeMemory.title}
                style={{ objectPosition: activeMemory.focus }}
              />
              <figcaption>{activeMemory.title}</figcaption>
            </figure>
            <button
              className="memory-lightbox__nav memory-lightbox__nav--next"
              type="button"
              onClick={showNext}
              aria-label="Next photo"
            >
              Next
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
