import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useGallery } from './hooks/useGallery.js';

export default function GalleryPage() {
  const location = useLocation();
  const { sections, loading, error } = useGallery();
  const flatGalleryImages = useMemo(
    () => sections.flatMap((section) => section.images),
    [sections],
  );
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const el = document.getElementById(id);
    if (!el) return;
    const t = window.setTimeout(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(t);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const len = flatGalleryImages.length;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setLightboxIndex((i) =>
          i === null ? i : i <= 0 ? len - 1 : i - 1,
        );
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setLightboxIndex((i) =>
          i === null ? i : i >= len - 1 ? 0 : i + 1,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIndex, flatGalleryImages.length]);

  const goPrev = () => {
    const len = flatGalleryImages.length;
    setLightboxIndex((i) =>
      i === null ? i : i <= 0 ? len - 1 : i - 1,
    );
  };

  const goNext = () => {
    const len = flatGalleryImages.length;
    setLightboxIndex((i) =>
      i === null ? i : i >= len - 1 ? 0 : i + 1,
    );
  };

  const openLightbox = (img) => {
    const index = flatGalleryImages.findIndex((item) => item.src === img.src);
    setLightboxIndex(index >= 0 ? index : 0);
  };

  const lightboxSlide =
    lightboxIndex !== null ? flatGalleryImages[lightboxIndex] : null;

  return (
    <main className="gallery-page">
      <header className="gallery-page-header">
        <p className="eyebrow">Gallery</p>
        <h1>Our Work</h1>
        <p className="gallery-page-lead">
          Browse full albums by celebration type—tap a category to jump to that section.
        </p>
      </header>

      {loading ? (
        <div className="gallery-status" role="status">
          <p>Loading gallery…</p>
        </div>
      ) : null}

      {error ? (
        <div className="gallery-status gallery-status--error" role="alert">
          <p>{error}</p>
          <p className="gallery-status-hint">
            Run <code>npm run upload-gallery</code> once to upload photos to Firebase.
          </p>
        </div>
      ) : null}

      {!loading && !error && sections.length === 0 ? (
        <div className="gallery-status" role="status">
          <p>No gallery photos yet.</p>
          <p className="gallery-status-hint">
            Run <code>npm run upload-gallery</code> to upload your albums.
          </p>
        </div>
      ) : null}

      {!loading && sections.length > 0 ? (
        <>
          <nav className="gallery-tabs" aria-label="Gallery categories">
            {sections.map((section) => (
              <a key={section.id} className="gallery-tab" href={`#${section.id}`}>
                {section.title}
              </a>
            ))}
          </nav>

          <div className="gallery-sections">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="gallery-album"
                aria-labelledby={`gallery-heading-${section.id}`}
              >
                <h2 id={`gallery-heading-${section.id}`} className="gallery-album-title">
                  {section.title}
                </h2>
                <div className="gallery-grid">
                  {section.images.map((img, index) => (
                    <figure key={`${section.id}-${img.storagePath ?? index}`} className="gallery-cell">
                      <button
                        type="button"
                        className="gallery-cell-trigger"
                        onClick={() => openLightbox(img)}
                        aria-label={`View larger: ${img.alt}`}
                      >
                        <img
                          src={img.src}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          width={800}
                          height={600}
                        />
                      </button>
                    </figure>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </>
      ) : null}

      {lightboxSlide ? (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged photo, ${lightboxIndex + 1} of ${flatGalleryImages.length}`}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="gallery-lightbox-close"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(null);
            }}
            aria-label="Close enlarged photo"
          >
            ×
          </button>
          <button
            type="button"
            className="gallery-lightbox-nav gallery-lightbox-nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous photo"
          >
            ‹
          </button>
          <button
            type="button"
            className="gallery-lightbox-nav gallery-lightbox-nav--next"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next photo"
          >
            ›
          </button>
          <div
            className="gallery-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={lightboxSlide.src}
              src={lightboxSlide.src}
              alt={lightboxSlide.alt}
              className="gallery-lightbox-image"
              decoding="async"
            />
            <p className="gallery-lightbox-counter" aria-live="polite">
              {lightboxIndex + 1} / {flatGalleryImages.length}
            </p>
          </div>
        </div>
      ) : null}
    </main>
  );
}
