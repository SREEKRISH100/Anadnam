import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.clearScrollMemory();

export default function Hero() {
  const containerRef = useRef(null);
  
  // Image Refs
  const img1Ref = useRef(null); // Exterior
  const img2Ref = useRef(null); // Living Room
  const img3Ref = useRef(null); // Stairs
  const img4Ref = useRef(null); // Bedroom
  
  // Caption Refs
  const cap1Ref = useRef(null);
  const cap2Ref = useRef(null);
  const cap3Ref = useRef(null);
  const cap4Ref = useRef(null);
  const indicatorRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // ---------------- DESKTOP LAYOUT (Pinning & Scrubbing) ----------------
    mm.add("(min-width: 768px)", () => {
      // Check if the page is loaded at the top
      const isAtTop = window.scrollY < 50;

      if (isAtTop) {
        // Run initial load zoom & fade in
        gsap.fromTo(img1Ref.current,
          { scale: 1.1 },
          { scale: 1, duration: 2.5, ease: 'power3.out' }
        );
        gsap.fromTo(cap1Ref.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.8, ease: 'power4.out', delay: 0.5 }
        );
        gsap.fromTo(indicatorRef.current,
          { opacity: 0 },
          { opacity: 0.6, duration: 1, delay: 1.8 }
        );
      } else {
        // If loaded scrolled down, skip initial load animations to let ScrollTrigger take over cleanly
        gsap.set(img1Ref.current, { scale: 1 });
        gsap.set(cap1Ref.current, { opacity: 0, y: -60 });
        gsap.set(indicatorRef.current, { opacity: 0 });
      }

      // Setup initial positions for desktop scroll-trigger to build on
      gsap.set([img2Ref.current, img3Ref.current, img4Ref.current], { opacity: 0 });

      // Scrollytelling Tour Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=400%', // Pinned scroll length (4x screen height)
          pin: true,
          scrub: 1.2,    // Smooth scrubbing
          invalidateOnRefresh: true,
        }
      });

      // 1. Exterior -> Living Room
      tl.to(img1Ref.current, { scale: 3.5, opacity: 0, duration: 1.5 })
        .fromTo(cap1Ref.current, { opacity: 1, y: 0 }, { opacity: 0, y: -60, duration: 0.8 }, '<')
        .fromTo(indicatorRef.current, { opacity: 0.6 }, { opacity: 0, duration: 0.4 }, '<')
        .fromTo(img2Ref.current, 
          { opacity: 0, scale: 1.0 }, 
          { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.out' }, 
          '-=1.2'
        )
        .fromTo(cap2Ref.current,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1.0 },
          '-=0.5'
        )
        // Pause on Living Room, then zoom and fade it out
        .to(img2Ref.current, { scale: 1.35, opacity: 0, duration: 1.5 }, '+=0.8')
        .to(cap2Ref.current, { opacity: 0, y: -60, duration: 0.8 }, '<')

      // 2. Living Room -> Stairs
      .fromTo(img3Ref.current, 
          { opacity: 0, scale: 1.0 }, 
          { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.out' }, 
          '-=1.2'
        )
        .fromTo(cap3Ref.current,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1.0 },
          '-=0.5'
        )
        // Pause on Stairs, then zoom and fade it out
        .to(img3Ref.current, { scale: 1.35, opacity: 0, duration: 1.5 }, '+=0.8')
        .to(cap3Ref.current, { opacity: 0, y: -60, duration: 0.8 }, '<')

      // 3. Stairs -> Bedroom
      .fromTo(img4Ref.current, 
          { opacity: 0, scale: 1.0 }, 
          { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.out' }, 
          '-=1.2'
        )
        .fromTo(cap4Ref.current,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1.0 },
          '-=0.5'
        )
        // Settle down on the final bedroom view
        .to(img4Ref.current, { scale: 1.03, duration: 1.5 });
    });

    // ---------------- MOBILE LAYOUT (Autoplay Cross-fade Loop) ----------------
    mm.add("(max-width: 767px)", () => {
      // Run initial load zoom & fade in unconditionally on mobile
      gsap.fromTo(img1Ref.current,
        { scale: 1.1 },
        { scale: 1, duration: 2.5, ease: 'power3.out' }
      );
      gsap.fromTo(cap1Ref.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.8, ease: 'power4.out', delay: 0.5 }
      );
      gsap.fromTo(indicatorRef.current,
        { opacity: 0 },
        { opacity: 0.6, duration: 1, delay: 1.8 }
      );

      // Hide other slides initially
      gsap.set([img2Ref.current, img3Ref.current, img4Ref.current], { opacity: 0 });
      gsap.set([cap2Ref.current, cap3Ref.current, cap4Ref.current], { opacity: 0 });

      const loopTl = gsap.timeline({ repeat: -1 });

      // Scene 1 is visible on load. After 3.5s, cross-fade to Scene 2.
      loopTl.to(img1Ref.current, { opacity: 0, duration: 1 }, '+=3.5')
        .to(cap1Ref.current, { opacity: 0, y: -20, duration: 0.5 }, '<')
        .to(img2Ref.current, { opacity: 1, duration: 1 }, '<')
        .fromTo(cap2Ref.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.3')
        
        // Wait on Scene 2, cross-fade to Scene 3
        .to(img2Ref.current, { opacity: 0, duration: 1 }, '+=3.5')
        .to(cap2Ref.current, { opacity: 0, y: -20, duration: 0.5 }, '<')
        .to(img3Ref.current, { opacity: 1, duration: 1 }, '<')
        .fromTo(cap3Ref.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.3')

        // Wait on Scene 3, cross-fade to Scene 4
        .to(img3Ref.current, { opacity: 0, duration: 1 }, '+=3.5')
        .to(cap3Ref.current, { opacity: 0, y: -20, duration: 0.5 }, '<')
        .to(img4Ref.current, { opacity: 1, duration: 1 }, '<')
        .fromTo(cap4Ref.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.3')

        // Wait on Scene 4, cross-fade back to Scene 1
        .to(img4Ref.current, { opacity: 0, duration: 1 }, '+=3.5')
        .to(cap4Ref.current, { opacity: 0, y: -20, duration: 0.5 }, '<')
        .to(img1Ref.current, { opacity: 1, duration: 1 }, '<')
        .fromTo(cap1Ref.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.3');
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section 
      id="hero"
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        backgroundColor: 'var(--bg)',
      }}
    >
      {/* ----------------- LAYER STACK: VIRTUAL TOUR IMAGES ----------------- */}
      
      {/* Scene 1: Exterior */}
      <img
        ref={img1Ref}
        src="/images/villa_exterior.jpg"
        alt="Anandam Exterior"
        className="hero-image-layer initial"
      />
      
      {/* Scene 2: Living Room */}
      <img
        ref={img2Ref}
        src="/images/villa_living.jpg"
        alt="Anandam Living Room"
        className="hero-image-layer"
      />

      {/* Scene 3: Stairs */}
      <img
        ref={img3Ref}
        src="/images/villa_stairs.jpg"
        alt="Anandam Stairs"
        className="hero-image-layer"
      />

      {/* Scene 4: Suite Room */}
      <img
        ref={img4Ref}
        src="/images/villa_bedroom.jpg"
        alt="Anandam Bed Suite"
        className="hero-image-layer"
      />

      {/* ----------------- CINEMATIC VIGNETTE OVERLAY ----------------- */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(to bottom, rgba(8,13,10,0.55) 0%, transparent 40%, transparent 60%, rgba(8,13,10,0.8) 100%)',
        zIndex: 6,
        pointerEvents: 'none',
      }} />

      {/* ----------------- STORYTELLING CAPTION LAYERS ----------------- */}
      
      {/* Caption 1: Welcome */}
      <div ref={cap1Ref} className="hero-caption" style={{ paddingBottom: '10vh' }}>
        <h1 className="font-serif hero-title">Anandam</h1>
        <p className="hero-subtitle">Your Blissful Riverside Getaway</p>
      </div>

      {/* Caption 2: Living Room */}
      <div ref={cap2Ref} className="hero-caption">
        <h2 className="font-serif hero-sec-title">The Living Room</h2>
        <p className="hero-sec-subtitle">Crafted for quiet, warm conversations.</p>
      </div>

      {/* Caption 3: Stairs */}
      <div ref={cap3Ref} className="hero-caption">
        <h2 className="font-serif hero-sec-title">The Ascension</h2>
        <p className="hero-sec-subtitle">Paths of hand-crafted wooden warmth.</p>
      </div>

      {/* Caption 4: Bedroom Suite */}
      <div ref={cap4Ref} className="hero-caption">
        <h2 className="font-serif hero-sec-title">Restful Solace</h2>
        <p className="hero-sec-subtitle">Where dreams meet the river's slow flow.</p>
      </div>

      {/* ----------------- SCROLL TO START INDICATOR ----------------- */}
      <div 
        ref={indicatorRef}
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 7,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          pointerEvents: 'none',
        }}
      >
        <span style={{
          fontSize: '0.65rem',
          textTransform: 'uppercase',
          letterSpacing: '0.25em',
          color: 'var(--text-muted)',
        }}>
          Scroll to Explore Villa
        </span>
        <div style={{
          width: '1px',
          height: '50px',
          backgroundColor: 'rgba(212, 175, 55, 0.4)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '25px',
            backgroundColor: 'var(--accent)',
            animation: 'scrollLine 2s cubic-bezier(0.16, 1, 0.3, 1) infinite',
          }} />
        </div>
      </div>

      <style>{`
        @keyframes scrollLine {
          0% { transform: translateY(-100%); }
          80% { transform: translateY(200%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </section>
  );
}
