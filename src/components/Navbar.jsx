import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const menuItemsRef = useRef([]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Reveal animation on load
    const tl = gsap.timeline();
    tl.fromTo(navRef.current, 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out', delay: 0.5 }
    );
    tl.fromTo(logoRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 1, ease: 'power3.out' },
      '-=0.8'
    );
    tl.fromTo(menuItemsRef.current,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
      '-=0.8'
    );


    // Track scroll to toggle brand text transparency
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleScrollTo = (selector) => {
    if (window.lenis) {
      // Scroll exactly to the top of the section (offset: 0)
      window.lenis.scrollTo(selector, {
        offset: 0,
        duration: 2.2,
      });
    } else {
      const element = document.querySelector(selector);
      if (element) {
        const elementTop = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: elementTop, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <nav 
        ref={navRef} 
        className="navbar"
      >
        {/* Brand Logo & Name */}
        <div 
          ref={logoRef} 
          className="interactive-hover"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            cursor: 'pointer',
          }}
        >
          <img 
            src="/images/logo.jpg" 
            alt="Anandam Logo" 
            style={{ 
              width: '45px', 
              height: '45px', 
              borderRadius: '50%', 
              objectFit: 'cover', 
              border: '1.5px solid var(--accent)',
              boxShadow: '0 0 10px rgba(212, 175, 55, 0.2)'
            }} 
          />
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column',
            opacity: isScrolled ? 0 : 1,
            visibility: isScrolled ? 'hidden' : 'visible',
            transition: 'opacity 0.4s ease, visibility 0.4s ease',
          }}>
            <span className="font-serif" style={{
              fontSize: '1.4rem',
              color: 'var(--text)',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              lineHeight: '1',
            }}>Anandam</span>
            <span style={{
              fontSize: '0.65rem',
              color: 'var(--accent)',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              marginTop: '2px',
            }}>The Buddha Bay</span>
          </div>
        </div>

        {/* Desktop Nav Menu Links */}
        <div className="nav-menu-desktop">
          {['Philosophy', 'Suites', 'Wellness', 'Gallery'].map((item, index) => (
            <button
              key={item}
              ref={el => menuItemsRef.current[index] = el}
              onClick={() => handleScrollTo(`#${item.toLowerCase()}`)}
              className="interactive-hover"
              style={{
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                color: 'var(--accent)',
                transition: 'var(--transition-fast)',
                padding: '0.5rem 0',
              }}
              onMouseEnter={(e) => e.target.style.color = 'var(--accent-light)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--accent)'}
            >
              {item}
            </button>
          ))}
          
          {/* Reservation CTA Button */}
          <button
            ref={el => menuItemsRef.current[4] = el}
            onClick={() => handleScrollTo('#booking')}
            className="btn-gold"
            data-cursor="RESERVE"
            style={{
              padding: '0.75rem 1.75rem',
              fontSize: '0.75rem',
            }}
          >
            Reserve
          </button>
        </div>

        {/* Mobile menu toggle trigger button */}
        <button
          className="mobile-only-flex interactive-hover"
          onClick={() => setMobileMenuOpen(true)}
          style={{
            display: 'none',
            color: 'var(--accent)',
            padding: '0.5rem',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          <Menu size={24} />
        </button>
      </nav>

      {/* Mobile Fullscreen Menu Drawer */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <button
          className="mobile-menu-close interactive-hover"
          onClick={() => setMobileMenuOpen(false)}
        >
          <X size={28} />
        </button>
        <div className="mobile-nav-links">
          {['Philosophy', 'Suites', 'Wellness', 'Gallery'].map((item) => (
            <button
              key={item}
              className="mobile-nav-link"
              onClick={() => {
                setMobileMenuOpen(false);
                handleScrollTo(`#${item.toLowerCase()}`);
              }}
            >
              {item}
            </button>
          ))}
          <button
            className="btn-gold"
            onClick={() => {
              setMobileMenuOpen(false);
              handleScrollTo('#booking');
            }}
            style={{
              marginTop: '1.5rem',
              padding: '1rem 3rem',
              fontSize: '0.9rem',
            }}
          >
            Reserve
          </button>
        </div>
      </div>
    </>
  );
}
