import React, { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import { useLenisScroll } from './hooks/useLenisScroll';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import './App.css';

// Route-level code-splitting for optimal first-load performance
const Home = lazy(() => import('./pages/Home'));
const Menu = lazy(() => import('./pages/Menu'));
const About = lazy(() => import('./pages/About'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Experiences = lazy(() => import('./pages/Experiences'));
const Contact = lazy(() => import('./pages/Contact'));

function RouteLoadingFallback() {
  return (
    <div className="route-loader-wrapper" role="status" aria-label="Loading page...">
      <div className="route-loader-spinner" />
    </div>
  );
}

// Automatically reset scroll position on route navigation (Lenis-aware)
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 120);
        return;
      }
    }
    if (window.__maitriLenis) {
      window.__maitriLenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/experience" element={<Experiences />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  useLenisScroll();

  return (
    <BrowserRouter>
      <CartProvider>
        <ScrollToTop />
        <div className="maitri-2-app">
          <Header />
          <main id="main-content">
            <Suspense fallback={<RouteLoadingFallback />}>
              <AnimatedRoutes />
            </Suspense>
          </main>
          <Footer />
          <CartDrawer />
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}
