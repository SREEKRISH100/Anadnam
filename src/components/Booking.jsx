import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Calendar, Users, Mail, User, Compass, CalendarCheck } from 'lucide-react';

export default function Booking() {
  const containerRef = useRef(null);
  const formRef = useRef(null);
  const successRef = useRef(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    suite: 'riverside-pavilion',
    checkIn: '',
    checkOut: '',
    guests: '2',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    // Reveal form container on scroll
    gsap.fromTo(formRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        }
      }
    );
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.checkIn || !formData.checkOut) {
      alert('Please fill in all details to proceed.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate luxury API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Animate success card entrance
      gsap.fromTo(successRef.current,
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, ease: 'power3.out' }
      );
    }, 2000);
  };

  return (
    <section 
      id="booking"
      ref={containerRef}
      className="section-padding"
      style={{
        backgroundColor: 'var(--bg)',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Background ambient lighting */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.03) 0%, transparent 70%)',
        zIndex: 1,
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        
        {!isSubmitted ? (
          <div 
            ref={formRef}
            className="glass-panel booking-glass-panel"
          >
            {/* Form Header */}
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span style={{
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.3em',
                color: 'var(--accent)',
                display: 'block',
                marginBottom: '1rem',
              }}>
                Sanctuary Booking
              </span>
              <h2 style={{
                fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                color: 'var(--text)',
                marginBottom: '1rem',
              }}>
                Begin Your Blissful Journey
              </h2>
              <p style={{
                fontSize: '0.9rem',
                color: 'var(--text-muted)',
                fontWeight: 300,
              }}>
                Submit a reservation inquiry. Our guest experience manager will contact you within 24 hours.
              </p>
            </div>

            {/* Submission Loader Overlay */}
            {isSubmitting && (
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(9, 10, 15, 0.9)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                borderRadius: '4px',
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  border: '1px solid rgba(212, 175, 55, 0.2)',
                  borderTop: '1px solid var(--accent)',
                  borderRadius: '50%',
                  animation: 'spin 1.5s linear infinite',
                  marginBottom: '1.5rem',
                }} />
                <span style={{
                  fontSize: '0.8rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.2em',
                  color: 'var(--accent-light)',
                }}>
                  Connecting with the river...
                </span>
              </div>
            )}

            {/* Main Form */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* Row 1: Guest Info */}
              <div className="booking-form-row">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)' }}>
                    Your Name
                  </label>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <User size={16} style={{ position: 'absolute', left: '1rem', color: 'var(--accent)', opacity: 0.6 }} />
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Eleanor Vance"
                      value={formData.name}
                      onChange={handleChange}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)' }}>
                    Email Address
                  </label>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <Mail size={16} style={{ position: 'absolute', left: '1rem', color: 'var(--accent)', opacity: 0.6 }} />
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. eleanor@luxury.com"
                      value={formData.email}
                      onChange={handleChange}
                      style={inputStyle}
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Select Suite & Guests */}
              <div className="booking-form-row">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)' }}>
                    Select Sanctuary Suite
                  </label>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <Compass size={16} style={{ position: 'absolute', left: '1rem', color: 'var(--accent)', opacity: 0.6 }} />
                    <select
                      name="suite"
                      value={formData.suite}
                      onChange={handleChange}
                      style={selectStyle}
                    >
                      <option value="riverside-pavilion">The Riverside Pavilion ($650/n)</option>
                      <option value="zen-sanctuary">The Zen Sanctuary ($550/n)</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)' }}>
                    Total Guests
                  </label>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <Users size={16} style={{ position: 'absolute', left: '1rem', color: 'var(--accent)', opacity: 0.6 }} />
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      style={selectStyle}
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 3: Calendar Dates */}
              <div className="booking-form-row">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)' }}>
                    Check-in Date
                  </label>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <Calendar size={16} style={{ position: 'absolute', left: '1rem', color: 'var(--accent)', opacity: 0.6 }} />
                    <input
                      type="date"
                      name="checkIn"
                      required
                      value={formData.checkIn}
                      onChange={handleChange}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)' }}>
                    Check-out Date
                  </label>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <Calendar size={16} style={{ position: 'absolute', left: '1rem', color: 'var(--accent)', opacity: 0.6 }} />
                    <input
                      type="date"
                      name="checkOut"
                      required
                      value={formData.checkOut}
                      onChange={handleChange}
                      style={inputStyle}
                    />
                  </div>
                </div>
              </div>

              {/* Booking Submit Button */}
              <button
                type="submit"
                className="btn-gold interactive-hover"
                data-cursor="SUBMIT INQUIRY"
                style={{
                  width: '100%',
                  padding: '1.25rem',
                  fontSize: '0.9rem',
                  marginTop: '1.5rem',
                }}
              >
                Submit Inquiry Request
              </button>

            </form>
          </div>
        ) : (
          /* Success State Card */
          <div 
            ref={successRef}
            className="glass-panel booking-glass-panel"
            style={{
              maxWidth: '600px',
              border: '1px solid var(--accent)',
              textAlign: 'center',
            }}
          >
            <CalendarCheck size={52} strokeWidth={1} color="var(--accent)" style={{ marginBottom: '2rem' }} />
            
            <h2 style={{
              fontSize: '2.5rem',
              color: 'var(--text)',
              marginBottom: '1.5rem',
            }}>
              Inquiry Received
            </h2>
            
            <p style={{
              fontSize: '1.1rem',
              color: 'var(--accent-light)',
              marginBottom: '1rem',
              fontWeight: 400,
            }}>
              Thank you for choosing Anandam, {formData.name}.
            </p>

            <p style={{
              fontSize: '0.95rem',
              color: 'var(--text-muted)',
              lineHeight: '1.8',
              fontWeight: 300,
              marginBottom: '3rem',
            }}>
              We have noted your interest in <strong>{formData.suite === 'riverside-pavilion' ? 'The Riverside Pavilion' : 'The Zen Sanctuary'}</strong> from <strong>{formData.checkIn}</strong> to <strong>{formData.checkOut}</strong>. A dedicated experience host will reach out to <strong>{formData.email}</strong> shortly to customize your itinerary.
            </p>

            <button 
              onClick={() => setIsSubmitted(false)}
              className="btn-gold interactive-hover"
              style={{ padding: '0.75rem 2rem', fontSize: '0.75rem' }}
            >
              Submit Another Inquiry
            </button>
          </div>
        )}

      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}

// Reusable custom input and select styles
const inputStyle = {
  width: '100%',
  backgroundColor: 'rgba(9, 10, 15, 0.8)',
  border: '1px solid var(--border)',
  borderRadius: '2px',
  color: 'var(--text)',
  padding: '1rem 1rem 1rem 3rem',
  fontSize: '0.9rem',
  outline: 'none',
  transition: 'border-color 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
  fontFamily: 'var(--font-sans)',
  fontWeight: 300,
};

const selectStyle = {
  ...inputStyle,
  appearance: 'none',
  backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23d4af37' stroke-width='1.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 1rem center',
  backgroundSize: '1.25rem',
  paddingRight: '3rem',
};
