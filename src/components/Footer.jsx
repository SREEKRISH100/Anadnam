import React from 'react';
import { ArrowUp, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{
      backgroundColor: 'var(--surface)',
      borderTop: '1px solid var(--border)',
      padding: '5rem 0 3rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div className="container">
        
        {/* Main Footer Content Grid */}
        <div className="footer-grid">
          {/* Column 1: Branding & Philosophy Summary */}
          <div>
            <h3 className="font-serif" style={{
              fontSize: '1.8rem',
              color: 'var(--text)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}>
              Anandam
            </h3>
            <p style={{
              color: 'var(--accent)',
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.25em',
              marginBottom: '1.5rem',
            }}>
              The Buddha Bay
            </p>
            <p style={{
              color: 'var(--text-muted)',
              fontSize: '0.9rem',
              lineHeight: '1.8',
              maxWidth: '320px',
              fontWeight: 300,
            }}>
              A premium, low-impact luxury getaway along the tranquil river bend. Committed to silent luxury, mindfulness, and environmental harmony.
            </p>
          </div>

          {/* Column 2: Contact Info */}
          <div>
            <h4 style={{
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              color: 'var(--text)',
              marginBottom: '1.5rem',
              fontWeight: 500,
            }}>
              Contact Us
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <a href="mailto:sanctuary@buddhabay.com" className="interactive-hover" style={contactLinkStyle}>
                <Mail size={16} strokeWidth={1.5} color="var(--accent)" />
                <span>sanctuary@buddhabay.com</span>
              </a>
              <a href="tel:+18005559369" className="interactive-hover" style={contactLinkStyle}>
                <Phone size={16} strokeWidth={1.5} color="var(--accent)" />
                <span>+1 (800) 555-ZENY</span>
              </a>
              <div style={contactLinkStyle}>
                <MapPin size={16} strokeWidth={1.5} color="var(--accent)" style={{ flexShrink: 0 }} />
                <span>108 Blissful Waters Lane, Buddha Bay, Rishikesh</span>
              </div>
            </div>
          </div>

          {/* Column 3: Navigation Quick Links */}
          <div>
            <h4 style={{
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              color: 'var(--text)',
              marginBottom: '1.5rem',
              fontWeight: 500,
            }}>
              Connect
            </h4>
            
            {/* Social Links */}
            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2.5rem' }}>
              <a href="#" className="interactive-hover" style={socialIconStyle} data-cursor="INSTAGRAM">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="interactive-hover" style={socialIconStyle} data-cursor="FACEBOOK">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
            </div>

            {/* Scroll to top */}
            <button 
              onClick={handleScrollToTop}
              className="btn-text interactive-hover"
              style={{ padding: '0.5rem 0' }}
            >
              Back to Top <ArrowUp size={16} />
            </button>
          </div>
        </div>

        {/* Bottom copyright area */}
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Anandam - The Buddha Bay. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#" className="interactive-hover" style={{ transition: 'color 0.3s' }} onMouseEnter={e => e.target.style.color = 'var(--accent)'} onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>Privacy Policy</a>
            <a href="#" className="interactive-hover" style={{ transition: 'color 0.3s' }} onMouseEnter={e => e.target.style.color = 'var(--accent)'} onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

const contactLinkStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  fontSize: '0.85rem',
  color: 'var(--text-muted)',
  transition: 'color 0.3s',
};

const socialIconStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  border: '1px solid var(--border)',
  color: 'var(--text-muted)',
  transition: 'var(--transition-fast)',
};
