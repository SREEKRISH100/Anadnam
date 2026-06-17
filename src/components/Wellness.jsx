import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Wellness() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    // Parallax scroll on the background image
    gsap.fromTo(bgRef.current,
      { yPercent: -10 },
      {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      }
    );

    // Fade in text content
    gsap.fromTo(contentRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      }
    );
  }, []);

  return (
    <section
      id="wellness"
      ref={sectionRef}
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        backgroundColor: 'var(--bg)',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Background Image with Parallax */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        left: 0,
        width: '100%',
        height: '120%',
        zIndex: 1,
        overflow: 'hidden',
      }}>
        <img
          ref={bgRef}
          src="/images/villa_balcony.jpg"
          alt="Riverside Yoga Deck"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.05)',
          }}
        />
        {/* Soft overlay gradient for contrast */}
        <div className="wellness-overlay" />
      </div>

      {/* Floating Content Overlay */}
      <div 
        ref={contentRef}
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
        }}
      >
        <div style={{ maxWidth: '550px' }}>
          <span style={{
            fontSize: '0.8rem',
            textTransform: 'uppercase',
            letterSpacing: '0.3em',
            color: 'var(--accent)',
            backgroundColor: 'rgba(212, 175, 55, 0.12)',
            padding: '0.4rem 1.2rem',
            borderRadius: '20px',
            display: 'inline-block',
            marginBottom: '1.5rem',
            border: '1px solid rgba(212, 175, 55, 0.25)',
          }}>
            Mindfulness & Wellness
          </span>
          
          <h2 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            color: 'var(--text)',
            lineHeight: 1.1,
            marginBottom: '2rem',
          }}>
            Riverside Yoga & Meditation
          </h2>
          
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '1.1rem',
            lineHeight: '1.8',
            fontWeight: 300,
          }}>
            Align your breath with the flow of the river. Private morning sessions are conducted on our floating wooden deck as the mist rises over the river, reconnecting your soul with nature.
          </p>
        </div>
      </div>
    </section>
  );
}
