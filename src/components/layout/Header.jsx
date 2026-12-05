import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { RESTAURANT_INFO } from '../../data/restaurantInfo';
import { Menu as MenuIcon, X, ArrowUpRight, Phone } from 'lucide-react';
import './Header.css';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/experiences', label: 'Experiences' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const { totalCount, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isDarkHeroRoute = ['/', '/menu', '/contact'].includes(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Pause Lenis and lock body scroll cleanly when mobile drawer opens
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.__maitriLenis?.stop();
    } else {
      document.body.style.overflow = '';
      window.__maitriLenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
      window.__maitriLenis?.start();
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`floating-pill-header-shell ${scrolled ? 'is-scrolled' : ''} ${
          !scrolled && isDarkHeroRoute ? 'is-over-dark-hero' : ''
        }`}
        role="banner"
      >
        <motion.div
          initial={{ y: -18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="floating-pill-navbar"
        >
          {/* LEFT: Original Maitri Katta Logo */}
          <Link to="/" className="pill-nav-brand" aria-label="Maitri Katta Home">
            <img
              src="/assets/maitri-katta-logo-transparent.png"
              alt="Maitri Katta"
              className="pill-nav-logo"
              width="124"
              height="62"
            />
          </Link>

          {/* CENTER: Clean Navigation Links */}
          <nav className="pill-nav-center" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.to === '/'
                  ? location.pathname === '/'
                  : location.pathname === link.to ||
                    (link.to === '/experiences' && location.pathname === '/experience');

              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={`pill-nav-link ${isActive ? 'is-active' : ''}`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="pill-nav-yellow-underline"
                      className="pill-active-underline"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* RIGHT: Prominent Rounded CTA + Mobile Menu Toggle */}
          <div className="pill-nav-right">
            <button
              type="button"
              className="btn-pill-order-now"
              onClick={openCart}
              aria-label={totalCount > 0 ? `Order Now (${totalCount} items in order)` : 'Order Now'}
            >
              <span>ORDER NOW</span>
              {totalCount > 0 && (
                <span className="pill-order-count">({totalCount})</span>
              )}
            </button>

            <button
              type="button"
              className="pill-mobile-hamburger"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              <MenuIcon size={22} strokeWidth={1.8} />
            </button>
          </div>
        </motion.div>
      </header>

      {/* MOBILE ANIMATED NAVIGATION DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pill-mobile-drawer-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            data-lenis-prevent
          >
            <div className="mobile-drawer-header">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="mobile-drawer-logo-link"
              >
                <img
                  src="/assets/maitri-katta-logo-transparent.png"
                  alt="Maitri Katta"
                  style={{ height: '60px', width: 'auto', objectFit: 'contain' }}
                  width="136"
                  height="68"
                />
              </Link>

              <button
                type="button"
                className="mobile-drawer-close-btn"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close Navigation Menu"
              >
                <X size={22} strokeWidth={1.8} />
              </button>
            </div>

            <motion.nav
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 10, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mobile-drawer-list"
              aria-label="Mobile Menu Links"
            >
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `mobile-drawer-item ${isActive ? 'is-active' : ''}`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="mobile-item-title">{link.label}</span>
                  <ArrowUpRight size={18} strokeWidth={1.6} className="mobile-item-arrow" />
                </NavLink>
              ))}
            </motion.nav>

            <div className="mobile-drawer-bottom">
              <button
                type="button"
                className="btn-mobile-drawer-order"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openCart();
                }}
              >
                <span>ORDER NOW {totalCount > 0 ? `(${totalCount})` : ''}</span>
              </button>

              <a
                href={`tel:${RESTAURANT_INFO.phone.replace(/\s+/g, '')}`}
                className="btn-mobile-drawer-phone"
              >
                <Phone size={15} />
                <span>{RESTAURANT_INFO.phone}</span>
              </a>

              <p className="mobile-drawer-hours">
                Ambernath East · Open Daily 12:00 PM – 12:00 AM
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
