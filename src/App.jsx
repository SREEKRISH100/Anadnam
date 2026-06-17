import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Accommodations from './components/Accommodations';
import Wellness from './components/Wellness';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import Footer from './components/Footer';

// Styles
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.clearScrollMemory();

export default function App() {
  useEffect(() => {
    // Force the scroll position to the top of the page on refresh/reload
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    let lenis;
    
    // Only initialize Lenis on desktop viewports to ensure smooth native touch-scrolling on mobile
    if (window.innerWidth >= 768) {
      lenis = new Lenis({
        duration: 1.4, // Slow and luxurious
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Smooth exponential ease
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.8, // Calibrated slow motion scroll
        touchMultiplier: 1.5,
      });

      // Make lenis globally accessible for slow, custom page navigation
      window.lenis = lenis;

      // Synchronize Lenis scrolling with GSAP ScrollTrigger
      lenis.on('scroll', ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
    }

    // Disable lag smoothing for instant ScrollTrigger synchronization
    gsap.ticker.lagSmoothing(0);

    // Global reveal animation triggers (using vanilla classes for simple fades)
    const revealElements = document.querySelectorAll('.reveal-text');
    revealElements.forEach((el) => {
      gsap.fromTo(el,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    });

    // Cleanup scroll instance on unmount
    return () => {
      if (lenis) {
        lenis.destroy();
        gsap.ticker.remove(lenis.raf);
      }
      delete window.lenis;
    };
  }, []);

  return (
    <>
      {/* Cinematic Film Grain / Noise Effect */}
      <div className="noise-overlay" />

      {/* Native Browser Cursor Used */}

      {/* Luxury Navigation Header */}
      <Navbar />

      {/* Fully Animated Landing Sections */}
      <main style={{ width: '100%', overflowX: 'hidden' }}>
        <Hero />
        <Philosophy />
        <Accommodations />
        <Wellness />
        <Gallery />
        <Booking />
      </main>

      {/* Luxury Branding Footer */}
      <Footer />
    </>
  );
}
