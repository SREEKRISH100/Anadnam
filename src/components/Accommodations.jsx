import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Maximize2, Users, Compass, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const SUITES = [
  {
    id: 'riverside-pavilion',
    name: 'The Riverside Pavilion',
    image: '/images/suite_interior.png',
    description: 'Designed with floor-to-ceiling glass to provide panoramic vistas of the winding river. Features a private cantilevered deck, modern open-concept wooden layout, and custom soaking tub.',
    size: '120 m²',
    capacity: '2 Guests',
    view: 'Unobstructed River View',
    price: '$650 / night',
  },
  {
    id: 'zen-sanctuary',
    name: 'The Zen Sanctuary',
    image: '/images/suite_zen.jpg',
    description: 'A Japanese-inspired sanctuary focused on organic simplicity. Slide open the shoji paper doors to connect with a private bamboo garden, or meditate on the low-profile cedar platform bed.',
    size: '95 m²',
    capacity: '2 Guests',
    view: 'Bamboo Garden & River View',
    price: '$550 / night',
  }
];

export default function Accommodations() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    // Header reveal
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

    // Animating individual suite cards
    cardRefs.current.forEach((card, index) => {
      if (!card) return;

      const imgContainer = card.querySelector('.suite-img-container');
      const img = card.querySelector('.suite-img');
      const content = card.querySelector('.suite-content');

      // Scroll-triggered Clip path reveal (Image expansion)
      gsap.fromTo(imgContainer,
        { clipPath: 'polygon(0 15%, 100% 15%, 100% 85%, 0 85%)' },
        {
          clipPath: 'polygon(0 0%, 100% 0%, 100% 100%, 0 100%)',
          duration: 1.8,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: card,
            start: 'top 75%',
            end: 'bottom 85%',
            scrub: true,
          }
        }
      );

      // Parallax effect inside the expanding container
      gsap.fromTo(img,
        { scale: 1.25, yPercent: -10 },
        {
          scale: 1,
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          }
        }
      );

      // Content reveal (Fade + Slide)
      gsap.fromTo(content,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 65%',
          }
        }
      );
    });
  }, []);

  const handleScrollToBooking = () => {
    if (window.lenis) {
      window.lenis.scrollTo('#booking', {
        offset: 0,
        duration: 2.2,
      });
    } else {
      const bookingSection = document.getElementById('booking');
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section 
      id="suites"
      ref={sectionRef}
      className="section-padding"
      style={{
        backgroundColor: 'var(--surface)',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="container">
        
        {/* Section Header */}
        <div ref={titleRef} style={{ marginBottom: '8rem', maxWidth: '650px' }}>
          <span style={{
            fontSize: '0.8rem',
            textTransform: 'uppercase',
            letterSpacing: '0.3em',
            color: 'var(--accent)',
            display: 'block',
            marginBottom: '1rem',
          }}>
            Luxury Accommodations
          </span>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            color: 'var(--text)',
            lineHeight: 1.1,
          }}>
            Designed for intimate connection.
          </h2>
        </div>

        {/* Suites Alternating List */}
        <div className="suites-container">
          {SUITES.map((suite, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={suite.id}
                ref={el => cardRefs.current[index] = el}
                className="suite-card-grid"
              >
                {/* Image side - order dynamically swapped for alternating layouts */}
                <div 
                  className="suite-img-container suite-image-side interactive-hover"
                  data-cursor="VIEW SUITE"
                  style={{
                    order: isEven ? 1 : 2,
                  }}
                >
                  <img
                    className="suite-img"
                    src={suite.image}
                    alt={suite.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transform: 'scale(1.25) translateY(-10%)',
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(to bottom, transparent 60%, rgba(9,10,15,0.4))',
                    pointerEvents: 'none',
                  }} />
                </div>

                {/* Content Side */}
                <div 
                  className="suite-content suite-content-side"
                  style={{ 
                    order: isEven ? 2 : 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{
                    fontSize: '1.5rem',
                    fontFamily: 'var(--font-serif)',
                    color: 'var(--accent)',
                    marginBottom: '1rem',
                  }}>
                    0{index + 1}
                  </span>
                  
                  <h3 style={{
                    fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                    color: 'var(--text)',
                    marginBottom: '1.5rem',
                    lineHeight: '1.2',
                  }}>
                    {suite.name}
                  </h3>

                  <p style={{
                    fontSize: '1rem',
                    color: 'var(--text-muted)',
                    lineHeight: '1.8',
                    marginBottom: '2.5rem',
                    fontWeight: 300,
                  }}>
                    {suite.description}
                  </p>

                  {/* Suite Specifications */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                    gap: '1.5rem',
                    padding: '2rem 0',
                    borderTop: '1px solid var(--border)',
                    borderBottom: '1px solid var(--border)',
                    marginBottom: '2.5rem',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Maximize2 size={16} strokeWidth={1.5} color="var(--accent)" />
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{suite.size}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Users size={16} strokeWidth={1.5} color="var(--accent)" />
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{suite.capacity}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Compass size={16} strokeWidth={1.5} color="var(--accent)" />
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{suite.view}</span>
                    </div>
                  </div>

                  {/* Pricing and Action */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>Rates starting at</span>
                      <div style={{ fontSize: '1.6rem', color: 'var(--accent-light)', fontFamily: 'var(--font-serif)', marginTop: '4px' }}>{suite.price}</div>
                    </div>
                    
                    <button 
                      onClick={handleScrollToBooking}
                      className="btn-text interactive-hover"
                    >
                      Book Suite <ArrowRight size={16} />
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
