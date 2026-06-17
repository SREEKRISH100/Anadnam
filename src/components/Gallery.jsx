import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const GALLERY_IMAGES = [
  { src: '/images/villa_exterior.jpg', alt: 'Villa Exterior', caption: 'The Grand Entrance' },
  { src: '/images/villa_living.jpg', alt: 'Living Room', caption: 'The Living Space' },
  { src: '/images/villa_stairs.jpg', alt: 'Wooden Stairs', caption: 'The Ascension' },
  { src: '/images/villa_bedroom.jpg', alt: 'Seating Sanctuary', caption: 'The Zen Lounge' },
  { src: '/images/suite_interior.png', alt: 'Riverside Pavilion', caption: 'Riverside Pavilion Suite' },
  { src: '/images/suite_zen.jpg', alt: 'Zen Sanctuary', caption: 'Zen Sanctuary Suite' },
  { src: '/images/villa_balcony.jpg', alt: 'River Deck', caption: 'The River Deck' },
  { src: '/images/gallery_stairs_decor.jpg', alt: 'Stairs Decor', caption: 'Lantern-Lit Stairway' },
  { src: '/images/gallery_night_view.png', alt: 'Night View', caption: 'Twilight Ambiance' },
  { src: '/images/gallery_dining.jpg', alt: 'Dining Hall', caption: 'The Dining Experience' },
  { src: '/images/gallery_bathroom.png', alt: 'Luxury Bathroom', caption: 'Stone & Wood Retreat' },
  { src: '/images/gallery_riverside.jpg', alt: 'Riverside Panorama', caption: 'The Tranquil River' },
  { src: '/images/gallery_outdoor_wet.jpg', alt: 'Wet Stone Courtyard', caption: 'Rain-kissed Stone Courtyard' },
  { src: '/images/gallery_outdoor_seating.jpg', alt: 'Riverside Deck Chairs', caption: 'Evening Deck Seating' },
  { src: '/images/gallery_garden_path.jpg', alt: 'Garden Path', caption: 'Stone Path through the Lawn' },
  { src: '/images/gallery_kitchen.png', alt: 'Villa Kitchen', caption: 'Modern Kitchen Design' },
];


export default function Gallery() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const gridRef = useRef(null);
  const imageRefs = useRef([]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    // Title reveal
    gsap.fromTo(titleRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 85%',
        }
      }
    );

    // Reveal all grid images at once when the grid comes into view
    const validImages = imageRefs.current.filter(Boolean);
    if (validImages.length > 0) {
      gsap.fromTo(validImages,
        { y: 50, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }
  }, []);

  const openLightbox = (index) => {
    setActiveIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
    document.body.classList.add('lightbox-active');
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
    document.body.classList.remove('lightbox-active');
  };

  const navigateLightbox = (direction) => {
    setActiveIndex((prev) => {
      if (direction === 'next') return (prev + 1) % GALLERY_IMAGES.length;
      return (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
    });
  };

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') navigateLightbox('next');
      if (e.key === 'ArrowLeft') navigateLightbox('prev');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      document.body.classList.remove('lightbox-active');
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="section-padding"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--bg)',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="container">

        {/* Section Header */}
        <div ref={titleRef} style={{ marginBottom: '5rem', maxWidth: '650px' }}>
          <span style={{
            fontSize: '0.8rem',
            textTransform: 'uppercase',
            letterSpacing: '0.3em',
            color: 'var(--accent)',
            display: 'block',
            marginBottom: '1rem',
          }}>
            Visual Journey
          </span>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            color: 'var(--text)',
            lineHeight: 1.1,
            marginBottom: '1.5rem',
          }}>
            A glimpse into serenity.
          </h2>
          <p style={{
            fontSize: '1rem',
            color: 'var(--text-muted)',
            lineHeight: '1.8',
            fontWeight: 300,
          }}>
            Each corner of Anandam tells a story — of light, warmth, and mindful design. Explore our spaces through these curated moments.
          </p>
        </div>

        {/* Masonry-style Gallery Grid */}
        <div
          ref={gridRef}
          className="gallery-masonry-grid"
        >
          {GALLERY_IMAGES.map((image, index) => {
            // Make some images span 2 rows for masonry effect
            const isLarge = index === 0 || index === 5 || index === 8 || index === 11 || index === 14;
            return (
              <div
                key={index}
                ref={el => imageRefs.current[index] = el}
                className="interactive-hover"
                data-cursor="VIEW"
                onClick={() => openLightbox(index)}
                style={{
                  position: 'relative',
                  gridRow: isLarge ? 'var(--is-large-span, span 2)' : 'span 1',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), filter 0.6s ease',
                    filter: 'brightness(0.85) saturate(1.05)',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.06)';
                    e.target.style.filter = 'brightness(1) saturate(1.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.filter = 'brightness(0.85) saturate(1.05)';
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* ========== FULLSCREEN LIGHTBOX ========== */}
      {lightboxOpen && (
        <div
          onClick={closeLightbox}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.95)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'fadeInLightbox 0.3s ease-out',
          }}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="lightbox-close-btn"
          >
            <X size={28} strokeWidth={1.5} />
          </button>

          {/* Prev Arrow */}
          <button
            onClick={(e) => { e.stopPropagation(); navigateLightbox('prev'); }}
            className="lightbox-arrow lightbox-arrow-left"
            style={lightboxArrowStyle}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Active Image */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="lightbox-image-container"
            style={{
              maxWidth: '85vw',
              maxHeight: '85vh',
              position: 'relative',
            }}
          >
            <img
              src={GALLERY_IMAGES[activeIndex].src}
              alt={GALLERY_IMAGES[activeIndex].alt}
              style={{
                maxWidth: '100%',
                maxHeight: '80vh',
                objectFit: 'contain',
                borderRadius: '4px',
                boxShadow: '0 20px 80px rgba(0, 0, 0, 0.6)',
              }}
            />
            {/* Caption below image */}
            <div style={{
              textAlign: 'center',
              marginTop: '1.5rem',
            }}>
              <span className="font-serif" style={{
                fontSize: '1.2rem',
                fontStyle: 'italic',
                color: 'var(--accent-light)',
                letterSpacing: '0.1em',
              }}>
                {GALLERY_IMAGES[activeIndex].caption}
              </span>
              <span style={{
                display: 'block',
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                marginTop: '0.5rem',
                letterSpacing: '0.15em',
              }}>
                {activeIndex + 1} / {GALLERY_IMAGES.length}
              </span>
            </div>
          </div>

          {/* Next Arrow */}
          <button
            onClick={(e) => { e.stopPropagation(); navigateLightbox('next'); }}
            className="lightbox-arrow lightbox-arrow-right"
            style={{ ...lightboxArrowStyle, left: 'auto', right: '2rem' }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      )}

      {/* Lightbox keyframes */}
      <style>{`
        @keyframes fadeInLightbox {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
}

const lightboxArrowStyle = {
  position: 'absolute',
  left: '2rem',
  top: '50%',
  transform: 'translateY(-50%)',
  color: 'var(--text-muted)',
  cursor: 'pointer',
  padding: '1rem',
  borderRadius: '50%',
  border: '1px solid rgba(212, 175, 55, 0.15)',
  backgroundColor: 'rgba(8, 13, 10, 0.5)',
  transition: 'all 0.3s ease',
  zIndex: 10001,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};
