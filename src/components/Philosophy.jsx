import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const titleRef = useRef(null);
  const quoteRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    // Elegant fade and slide up for title
    gsap.fromTo(titleRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );

    // Staggered reveal for paragraphs
    const paragraphs = textRef.current.querySelectorAll('p');
    gsap.fromTo(paragraphs,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        }
      }
    );


    // Quote reveal remains dynamic on scroll

    // Elegant quote reveal
    gsap.fromTo(quoteRef.current,
      { opacity: 0, scale: 0.95 },
      {
        opacity: 0.85,
        scale: 1,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: quoteRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }, []);

  return (
    <section 
      id="philosophy"
      ref={containerRef}
      className="section-padding"
      style={{
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--bg)',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="container philosophy-grid">
        
        {/* Left Side: Elegant Zen Narrative */}
        <div style={{ zIndex: 2 }}>
          <span style={{
            fontSize: '0.8rem',
            textTransform: 'uppercase',
            letterSpacing: '0.3em',
            color: 'var(--accent)',
            display: 'block',
            marginBottom: '1rem',
          }}>
            The Spirit of Anandam
          </span>
          
          <h2 ref={titleRef} style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            color: 'var(--text)',
            marginBottom: '2.5rem',
            lineHeight: 1.1,
          }}>
            A sanctuary where stillness meets soul.
          </h2>

          <div ref={textRef} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <p style={{
              fontSize: '1.15rem',
              color: 'var(--text)',
              lineHeight: '1.8',
              fontWeight: 300,
            }}>
              "Anandam" represents the state of pure bliss. It is the conscious alignment of mind, body, and nature. Located along the tranquil bends of the river, our home stay experience is carefully designed to return you to your natural rhythm.
            </p>
            <p style={{
              fontSize: '1rem',
              color: 'var(--text-muted)',
              lineHeight: '1.8',
            }}>
              Every material, line, and vista has been curated to create harmony. Floor-to-ceiling glass pavilions blur the lines between the luxury of shelter and the freedom of the outdoors. Watch the mist drift over the waters as the morning sun casts a golden glow over your private deck.
            </p>
          </div>
        </div>

        {/* Right Side: Visual Layered Parallax Logo & Quote */}
        <div style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
        }}>
          {/* Motion Group — rings + logo move together on scroll */}
          <div ref={logoRef} className="philosophy-logo-container">
            {/* Animated Glow Ring behind logo */}
            <div style={{
              position: 'absolute',
              width: '320px',
              height: '320px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(212, 175, 55, 0.06) 0%, transparent 70%)',
              zIndex: 1,
              pointerEvents: 'none',
              animation: 'pulseGlow 4s ease-in-out infinite',
            }} />

            {/* Outer rotating ring */}
            <div style={{
              position: 'absolute',
              width: '300px',
              height: '300px',
              borderRadius: '50%',
              border: '1px solid rgba(212, 175, 55, 0.1)',
              zIndex: 1,
              pointerEvents: 'none',
              animation: 'spinSlow 30s linear infinite',
            }}>
              {/* Orbit dots */}
              {[0, 90, 180, 270].map((deg) => (
                <div key={deg} style={{
                  position: 'absolute',
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent)',
                  opacity: 0.4,
                  top: '50%',
                  left: '50%',
                  transform: `rotate(${deg}deg) translateX(var(--orbit-radius, 150px)) translateY(-3px)`,
                }} />
              ))}
            </div>

            {/* Inner counter-rotating ring */}
            <div style={{
              position: 'absolute',
              width: '260px',
              height: '260px',
              borderRadius: '50%',
              border: '1px dashed rgba(212, 175, 55, 0.08)',
              zIndex: 1,
              pointerEvents: 'none',
              animation: 'spinSlowReverse 25s linear infinite',
            }} />

            {/* Logo Image with Float */}
            <div style={{
              zIndex: 2,
              pointerEvents: 'none',
              animation: 'floatLogo 6s ease-in-out infinite',
            }}>
              <img 
                src="/images/logo.jpg" 
                alt="Anandam Logo"
                style={{
                  width: '200px',
                  height: '200px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid rgba(212, 175, 55, 0.3)',
                  boxShadow: '0 0 40px rgba(212, 175, 55, 0.15), 0 0 80px rgba(212, 175, 55, 0.05)',
                  filter: 'contrast(1.05) brightness(1.02)',
                }}
              />
            </div>
          </div>

          {/* Keyframes for motion effects */}
          <style>{`
            @keyframes floatLogo {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-12px); }
            }
            @keyframes pulseGlow {
              0%, 100% { transform: scale(1); opacity: 1; }
              50% { transform: scale(1.15); opacity: 0.6; }
            }
            @keyframes spinSlow {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            @keyframes spinSlowReverse {
              from { transform: rotate(0deg); }
              to { transform: rotate(-360deg); }
            }
          `}</style>

          {/* Luxury Quote */}
          <div 
            ref={quoteRef} 
            className="font-serif" 
            style={{
              marginTop: '4rem',
              textAlign: 'center',
              fontSize: '1.6rem',
              fontStyle: 'italic',
              color: 'var(--accent-light)',
              maxWidth: '380px',
              zIndex: 3,
              lineHeight: '1.4',
            }}
          >
            "In the valley of the mind, let the river flow."
          </div>
        </div>

      </div>
    </section>
  );
}
