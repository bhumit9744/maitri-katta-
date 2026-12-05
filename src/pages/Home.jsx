import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCart } from '../context/CartContext';
import { MENU_ITEMS } from '../data/menuData';
import { GALLERY_ITEMS } from '../data/galleryData';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import { GOOGLE_REVIEWS_DATA } from '../data/googleReviews';
import { EditorialPageTransition, EDITORIAL_EASE } from '../components/common/MotionPrimitives';
import CustomerReviewsSection from '../components/common/CustomerReviewsSection';
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  Check,
  MessageCircle,
  MapPin,
  Star,
  Calendar
} from 'lucide-react';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

// Hero background photography slideshow scenes
const HERO_SLIDES = [
  {
    src: '/assets/real/maitri-garden-lantern-hall.webp',
    alt: 'Maitri Katta lantern-lit dining hall and garden lounge at night',
  },
  {
    src: '/assets/real/dish-tandoori-feast-flatlay.webp',
    alt: 'Tandoori feast spread with blistered naans and smoky kebabs',
  },
  {
    src: '/assets/real/maitri-entrance-night.webp',
    alt: 'Maitri Katta illuminated entrance archway at night',
  },
  {
    src: '/assets/real/dish-royal-starter-platter.webp',
    alt: 'Royal sizzling crispy platter feast at Maitri Katta',
  },
  {
    src: '/assets/real/maitri-lounge-candlelight.webp',
    alt: 'Candlelit wooden booths inside Maitri Katta lounge',
  },
];

// Editorial Menu Chapters powered dynamically from real MENU_ITEMS data
const HOME_MENU_CATEGORIES = [
  {
    id: 'starters',
    label: 'Starters',
    subtitle: 'Crisp Tawa & Coastal Appetisers',
    image: '/assets/real/dish-chicken-skewers-masala.webp',
    filterCategories: ['starters'],
  },
  {
    id: 'chinese',
    label: 'Chinese',
    subtitle: 'High-Flame Indo-Chinese Wok',
    image: '/assets/dragon-chicken.webp',
    filterCategories: ['chinese'],
  },
  {
    id: 'indian-main',
    label: 'Indian Main Course',
    subtitle: 'Stone-Ground Agri & Royal Gravies',
    image: '/assets/mutton-lapeta.webp',
    filterCategories: ['agri', 'main-course'],
  },
  {
    id: 'tandoor',
    label: 'Tandoor',
    subtitle: 'Smoky Charcoal Clay Oven Roasts',
    image: '/assets/real/dish-royal-starter-platter.webp',
    filterCategories: ['tandoor'],
  },
  {
    id: 'breads',
    label: 'Breads',
    subtitle: 'Tandoor Naans, Ghavan & Handi Rice',
    image: '/assets/real/dish-tandoori-feast-flatlay.webp',
    filterCategories: ['breads-rice'],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    subtitle: 'Sizzling Brownies & Earthen Kulfi',
    image: '/assets/dishes/sizzling-brownie.webp',
    filterCategories: ['desserts'],
  },
  {
    id: 'beverages',
    label: 'Beverages',
    subtitle: 'Konkani Solkadhi & Crafted Coolers',
    image: '/assets/dishes/blue-lagoon.webp',
    filterCategories: ['mocktails'],
  },
];

// Curated Ambience Gallery Frames using authentic restaurant photography
const AMBIENCE_GALLERY = [
  {
    id: 'amb-1',
    title: 'The Lantern Dining Hall',
    caption: 'Warm string lights, screened evenings & cushioned family booths.',
    image: '/assets/real/maitri-garden-lantern-hall.webp',
  },
  {
    id: 'amb-2',
    title: 'Candlelit Lounge',
    caption: 'Intimate wooden tables lit by warm brass table lanterns.',
    image: '/assets/real/maitri-lounge-candlelight.webp',
  },
  {
    id: 'amb-3',
    title: 'Garden Pergola Courtyard',
    caption: 'Woven bamboo lamps and tropical greens under open Ambernath skies.',
    image: '/assets/unnamed (4).webp',
  },
  {
    id: 'amb-4',
    title: 'Floral Family Canopy',
    caption: 'Vibrant pop-art walls and comfortable seating for multi-generational dinners.',
    image: '/assets/real/maitri-family-dining-mural.webp',
  },
  {
    id: 'amb-6',
    title: 'Retro Bollywood Legends Wall',
    caption: 'Nostalgic hand-painted cinema portraits celebrating classic Indian warmth.',
    image: '/assets/real/maitri-bollywood-legends-mural.webp',
  },
];

// Build a seamless, deduplicated collection combining curated ambience + all authentic gallery images
const CONTINUOUS_SLIDESHOW_IMAGES = (() => {
  const seen = new Set();
  const combined = [];

  AMBIENCE_GALLERY.forEach((item) => {
    if (!seen.has(item.image)) {
      seen.add(item.image);
      combined.push(item);
    }
  });

  GALLERY_ITEMS.forEach((item) => {
    if (!seen.has(item.image)) {
      seen.add(item.image);
      combined.push({
        id: `gal-${item.id}`,
        title: item.title,
        caption: item.caption,
        image: item.image,
      });
    }
  });

  return combined;
})();

export default function Home() {
  const { addToCart } = useCart();
  const [activeMenuCat, setActiveMenuCat] = useState('starters');
  const [addedDishId, setAddedDishId] = useState(null);
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const pageRef = useRef(null);

  // Smooth auto-crossfading hero background slideshow
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const timer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // Resolve signature dishes directly from real MENU_ITEMS
  const signatureDishes = useMemo(() => {
    const kepsa = MENU_ITEMS.find((i) => i.id === 'chicken-kepsa');
    const muttonLapeta = MENU_ITEMS.find((i) => i.id === 'agri-mutton-lapeta');
    const surmai = MENU_ITEMS.find((i) => i.id === 'surmai-tawa-fry');
    return {
      featured: kepsa,
      supporting: [muttonLapeta, surmai].filter(Boolean),
    };
  }, []);

  const currentMenuCatObj = useMemo(
    () => HOME_MENU_CATEGORIES.find((c) => c.id === activeMenuCat) || HOME_MENU_CATEGORIES[0],
    [activeMenuCat]
  );

  const currentMenuDishes = useMemo(() => {
    return MENU_ITEMS.filter((item) =>
      currentMenuCatObj.filterCategories.includes(item.category)
    ).slice(0, 6);
  }, [currentMenuCatObj]);

  const handleQuickAdd = (dish) => {
    addToCart(dish);
    setAddedDishId(dish.id);
    setTimeout(() => {
      setAddedDishId((curr) => (curr === dish.id ? null : curr));
    }, 1500);
  };

  // GSAP + ScrollTrigger Restrained Choreography
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .fromTo(
          '.hero-clip-line',
          { clipPath: 'inset(0 0 100% 0)', y: 28, opacity: 0 },
          {
            clipPath: 'inset(0 0 0% 0)',
            y: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.12,
          },
          0.2
        )
        .fromTo(
          '.hero-fade-in',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.1 },
          0.55
        );

      // Gentle Hero Parallax
      gsap.to('.hero-parallax-wrap', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.cinematic-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Restrained Image Mask Reveals
      gsap.utils.toArray('.gsap-reveal-frame').forEach((frame) => {
        const img = frame.querySelector('img');
        gsap.fromTo(
          frame,
          { clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.35 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 86%',
              once: true,
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.08 },
            {
              scale: 1.0,
              duration: 1.2,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: frame,
                start: 'top 86%',
                once: true,
              },
            }
          );
        }
      });

      // Staggered Text Fades
      gsap.utils.toArray('.gsap-stagger-block').forEach((block) => {
        const children = block.querySelectorAll('.gsap-stagger-item');
        if (!children.length) return;
        gsap.fromTo(
          children,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      // Final CTA Parallax
      gsap.fromTo(
        '.final-cta-bg-img',
        { yPercent: -8, scale: 1.08 },
        {
          yPercent: 8,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: '.final-cta-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <EditorialPageTransition>
      <div className="editorial-home" ref={pageRef}>
        {/* =========================================================================
            SECTION 01 — CINEMATIC HERO
            ========================================================================= */}
        <section className="cinematic-hero" aria-label="Welcome to Maitri Katta">
          <div className="hero-media-layer" aria-hidden="true">
            <div className="hero-parallax-wrap">
              {HERO_SLIDES.map((slide, idx) => (
                <img
                  key={slide.src}
                  src={slide.src}
                  alt={idx === 0 ? slide.alt : ''}
                  className={`hero-bg-img ${idx === heroSlideIdx ? 'is-active' : ''}`}
                  loading="eager"
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  decoding="async"
                  width="1920"
                  height="1080"
                />
              ))}
            </div>
            <div className="hero-warm-overlay" />
          </div>

          <div className="container-editorial hero-foreground">
            <div className="hero-content-wrap">
              <h1 className="hero-display-headline">
                <span className="hero-clip-wrap">
                  <span className="hero-clip-line">GOOD FOOD.</span>
                </span>
                <span className="hero-clip-wrap">
                  <span className="hero-clip-line">GREAT COMPANY.</span>
                </span>
                <span className="hero-clip-wrap">
                  <span className="hero-clip-line is-brand-yellow">BEAUTIFUL MEMORIES.</span>
                </span>
              </h1>

              <p className="hero-supporting-copy hero-fade-in">
                Where every meal brings everyone closer.
              </p>

              <div className="hero-cta-row hero-fade-in">
                <Link to="/menu" className="btn-editorial-primary">
                  <span>Explore Menu</span>
                  <ArrowRight size={16} strokeWidth={1.8} />
                </Link>
                <Link to="/contact#reserve" className="btn-editorial-outline-light">
                  <span>Reserve Your Table</span>
                  <Calendar size={15} strokeWidth={1.6} />
                </Link>
              </div>
            </div>

            <div className="hero-bottom-bar hero-fade-in">
              <span>Open Daily · 12:00 PM – 12:00 AM</span>

              <div className="hero-slide-dots" role="tablist" aria-label="Hero background scenes">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === heroSlideIdx}
                    aria-label={`Show scene ${idx + 1}`}
                    className={`hero-slide-dot ${idx === heroSlideIdx ? 'is-active' : ''}`}
                    onClick={() => setHeroSlideIdx(idx)}
                  />
                ))}
              </div>

              <span className="hero-scroll-hint">Scroll to Discover</span>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 02 — BRAND STORY
            ========================================================================= */}
        <section className="editorial-story-section" aria-label="Our Brand Story">
          <div className="container-editorial">
            <div className="story-asymmetric-grid">
              {/* Left: Asymmetric Photography Composition */}
              <div className="story-visual-column">
                <div className="story-main-frame gsap-reveal-frame">
                  <img
                    src="/assets/real/maitri-entrance-night.webp"
                    alt="Illuminated night entrance gateway to Maitri Katta Family Garden Restaurant"
                    className="story-main-img"
                    loading="lazy"
                    width="1024"
                    height="683"
                  />
                </div>

                <div className="story-inset-frame">
                  <img
                    src="/assets/real/maitri-bollywood-legends-mural.webp"
                    alt="Hand-painted vintage Bollywood legends wall mural inside Maitri Katta"
                    className="story-inset-img"
                    loading="lazy"
                    width="809"
                    height="1024"
                  />
                  <span className="inset-frame-caption">
                    Retro Cinema Lounge · Interior Wall
                  </span>
                </div>
              </div>

              {/* Right: Narrative Column */}
              <div className="story-text-column gsap-stagger-block">
                <h2 className="editorial-section-title gsap-stagger-item">
                  A LITTLE MORE THAN JUST A MEAL.
                </h2>

                <div className="story-editorial-lead gsap-stagger-item">
                  <p>
                    In Marathi, a <em>Katta</em> is more than a gathering spot—it is the anchor of every unhurried evening, every milestone toast, and every heartfelt conversation shared over steaming plates.
                  </p>
                  <p>
                    Born in the quiet garden lanes of Ambernath East, Maitri Katta pairs stone-ground Agri-Konkani traditions and smoky clay-oven craftsmanship with an open-air setting designed for families, friends, and multi-generational celebrations.
                  </p>
                </div>

                <div className="story-metrics-row gsap-stagger-item">
                  <div className="story-metric">
                    <span className="metric-num">6,500+</span>
                    <span className="metric-label">Google Reviews</span>
                  </div>
                  <div className="story-metric">
                    <span className="metric-num">67+</span>
                    <span className="metric-label">Fresh Dishes</span>
                  </div>
                  <div className="story-metric">
                    <span className="metric-num">12–12</span>
                    <span className="metric-label">Open Daily</span>
                  </div>
                </div>

                <div className="gsap-stagger-item">
                  <Link to="/about" className="editorial-text-link">
                    <span>Read Our Story</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 03 — SIGNATURE DISHES (Muted Cream Backdrop + Warm Charcoal Card Accents)
            ========================================================================= */}
        <section className="signature-dishes-section" aria-label="Signature Dishes">
          <div className="container-editorial">
            <div className="signature-header-row gsap-stagger-block">
              <div>
                <h2 className="editorial-section-title gsap-stagger-item">
                  SIGNATURE CREATIONS.
                </h2>
              </div>
              <p className="signature-header-note gsap-stagger-item">
                Prepared fresh to order using stone-ground Agri spices, slow charcoal embers, and coastal catch.
              </p>
            </div>

            <div className="signature-asymmetric-grid">
              {/* Large Featured Dish */}
              {signatureDishes.featured && (
                <article className="signature-featured-card">
                  <div className="signature-featured-frame gsap-reveal-frame">
                    <img
                      src={signatureDishes.featured.image}
                      alt={signatureDishes.featured.name}
                      className="signature-img"
                      loading="lazy"
                      width="812"
                      height="1024"
                    />
                  </div>
                  <div className="signature-item-meta">
                    <div className="signature-meta-top">
                      <div className="signature-title-group">
                        <span
                          className={`food-type-icon ${signatureDishes.featured.isVeg ? 'veg' : 'non-veg'}`}
                        />
                        <h3 className="signature-dish-name">{signatureDishes.featured.name}</h3>
                      </div>
                      <span className="signature-dish-price">₹{signatureDishes.featured.price}</span>
                    </div>
                    <p className="signature-dish-desc">{signatureDishes.featured.description}</p>
                    <button
                      type="button"
                      className="btn-signature-add"
                      onClick={() => handleQuickAdd(signatureDishes.featured)}
                    >
                      {addedDishId === signatureDishes.featured.id ? (
                        <>
                          <Check size={14} />
                          <span>Added to Order</span>
                        </>
                      ) : (
                        <>
                          <Plus size={14} />
                          <span>Add to Order</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              )}

              {/* Two Supporting Dishes Stacked */}
              <div className="signature-supporting-column">
                {signatureDishes.supporting.map((dish) => (
                  <article key={dish.id} className="signature-supporting-card">
                    <div className="signature-supporting-frame gsap-reveal-frame">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="signature-img"
                        loading="lazy"
                        width="768"
                        height="1024"
                      />
                    </div>
                    <div className="signature-item-meta">
                      <div className="signature-meta-top">
                        <div className="signature-title-group">
                          <span
                            className={`food-type-icon ${dish.isVeg ? 'veg' : 'non-veg'}`}
                          />
                          <h3 className="signature-dish-name">{dish.name}</h3>
                        </div>
                        <span className="signature-dish-price">₹{dish.price}</span>
                      </div>
                      <p className="signature-dish-desc">{dish.description}</p>
                      <button
                        type="button"
                        className="btn-signature-add"
                        onClick={() => handleQuickAdd(dish)}
                      >
                        {addedDishId === dish.id ? (
                          <>
                            <Check size={14} />
                            <span>Added to Order</span>
                          </>
                        ) : (
                          <>
                            <Plus size={14} />
                            <span>Add to Order</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="signature-footer-cta">
              <Link to="/menu" className="btn-editorial-forest">
                <span>Explore Full Menu</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 04 — THE AMBIENCE ("WHERE STORIES BEGIN.")
            ========================================================================= */}
        <section className="ambience-editorial-section" aria-label="The Ambience">
          <div className="container-editorial">
            <div className="ambience-header-split gsap-stagger-block">
              <div>
                <h2 className="editorial-section-title gsap-stagger-item">
                  WHERE STORIES BEGIN.
                </h2>
              </div>
              <div className="ambience-header-right gsap-stagger-item">
                <p className="ambience-lead-copy">
                  Lantern-lit garden lawns, warm interior booths, floral canopies, and glowing pergolas built for lingering twilight conversations.
                </p>
                <Link to="/experiences" className="editorial-text-link">
                  <span>Explore Dining Spaces</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>

          <div className="ambience-gallery-viewport" aria-label="Continuous photo slideshow of Maitri Katta">
            <div className="ambience-horizontal-track is-continuous-marquee">
              {CONTINUOUS_SLIDESHOW_IMAGES.map((item, idx) => (
                <figure key={`slide-a-${item.id}`} className="ambience-gallery-slide">
                  <div className="ambience-slide-frame">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="ambience-slide-img"
                      loading={idx < 5 ? 'eager' : 'lazy'}
                      decoding="async"
                      width="900"
                      height="640"
                    />
                  </div>
                  <figcaption className="ambience-slide-caption">
                    <h3 className="ambience-slide-title">{item.title}</h3>
                    <p className="ambience-slide-desc">{item.caption}</p>
                  </figcaption>
                </figure>
              ))}

              {/* Seamless duplicate pass for infinite wrap */}
              {CONTINUOUS_SLIDESHOW_IMAGES.map((item) => (
                <figure
                  key={`slide-b-${item.id}`}
                  className="ambience-gallery-slide"
                  aria-hidden="true"
                >
                  <div className="ambience-slide-frame">
                    <img
                      src={item.image}
                      alt=""
                      className="ambience-slide-img"
                      loading="lazy"
                      decoding="async"
                      width="900"
                      height="640"
                    />
                  </div>
                  <figcaption className="ambience-slide-caption">
                    <p className="ambience-slide-title">{item.title}</p>
                    <p className="ambience-slide-desc">{item.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 05 — THE MENU (Botanical Paper Menu Preview)
            ========================================================================= */}
        <section className="home-menu-preview-section" id="menu-showcase" aria-label="Interactive Menu Explorer">
          <div className="container-editorial">
            <div className="menu-showcase-header gsap-stagger-block">
              <div>
                <h2 className="editorial-section-title gsap-stagger-item">
                  FROM THE KITCHEN.
                </h2>
              </div>
              <Link to="/menu" className="btn-editorial-outline gsap-stagger-item">
                <span>View Full Menu</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="home-menu-tabs" role="tablist" aria-label="Menu Categories">
              {HOME_MENU_CATEGORIES.map((cat) => {
                const isSelected = activeMenuCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`home-menu-tab ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setActiveMenuCat(cat.id)}
                  >
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeMenuCat}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="home-menu-paper-card"
              >
                <div className="home-menu-visual">
                  <div className="home-menu-visual-frame">
                    <img
                      src={currentMenuCatObj.image}
                      alt={currentMenuCatObj.label}
                      className="home-menu-visual-img"
                      loading="lazy"
                      width="800"
                      height="960"
                    />
                  </div>
                  <div className="home-menu-visual-caption">
                    <h3 className="visual-cap-title">{currentMenuCatObj.label}</h3>
                    <p className="visual-cap-sub">{currentMenuCatObj.subtitle}</p>
                  </div>
                </div>

                <div className="home-menu-ledger">
                  {currentMenuDishes.map((dish) => (
                    <div key={dish.id} className="home-ledger-row">
                      <div className="home-ledger-left">
                        <span
                          className={`food-type-icon ${dish.isVeg ? 'veg' : 'non-veg'}`}
                        />
                        <div>
                          <h4 className="home-ledger-name">{dish.name}</h4>
                          <p className="home-ledger-desc">{dish.description}</p>
                        </div>
                      </div>

                      <div className="home-ledger-right">
                        <span className="home-ledger-price">₹{dish.price}</span>
                        <button
                          type="button"
                          className={`btn-home-ledger-add ${addedDishId === dish.id ? 'is-added' : ''}`}
                          onClick={() => handleQuickAdd(dish)}
                        >
                          {addedDishId === dish.id ? (
                            <>
                              <Check size={13} />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus size={13} />
                              <span>Add</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="home-ledger-bottom">
                    <Link
                      to={`/menu?category=${currentMenuCatObj.filterCategories[0]}`}
                      className="editorial-text-link"
                    >
                      <span>See All {currentMenuCatObj.label}</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* =========================================================================
            SECTION 06 — CELEBRATIONS ("EVERY GATHERING DESERVES GREAT FOOD.")
            ========================================================================= */}
        <section className="celebrations-editorial-section" aria-label="Celebrations & Gatherings">
          <div className="container-editorial">
            <div className="celebrations-grid">
              <div className="celebrations-copy-col gsap-stagger-block">
                <h2 className="editorial-section-title gsap-stagger-item">
                  EVERY GATHERING DESERVES GREAT FOOD.
                </h2>
                <p className="celebrations-lead gsap-stagger-item">
                  From milestone birthday dinners under glowing string lights to Sunday family feasts and lively weekend reunions—our lawn and indoor halls welcome every celebration warmly.
                </p>

                <ul className="celebrations-occasions-list gsap-stagger-item">
                  <li>Family Dinners &amp; Dedicated Family Seating</li>
                  <li>Birthday Celebrations &amp; Cake-Cutting Tables</li>
                  <li>Group Gatherings &amp; Match-Night Screenings</li>
                  <li>Special Occasions &amp; Custom Feast Platters</li>
                </ul>

                <div className="celebrations-trust-card gsap-stagger-item">
                  <div className="trust-stars">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} size={13} fill="#F5C928" stroke="#F5C928" />
                    ))}
                    <span className="trust-score">{GOOGLE_REVIEWS_DATA.googleRating} / 5</span>
                  </div>
                  <p className="trust-quote">
                    “A perfect place to enjoy great food and create beautiful memories.”
                  </p>
                  <span className="trust-meta">
                    {GOOGLE_REVIEWS_DATA.totalReviewsCount} Verified Google Ratings
                  </span>
                </div>
              </div>

              <div className="celebrations-visual-col">
                <div className="celebration-primary-frame gsap-reveal-frame">
                  <img
                    src="/assets/real/maitri-family-dining-mural.webp"
                    alt="Families dining together under Maitri Katta floral canopies"
                    className="celebration-img"
                    loading="lazy"
                    width="698"
                    height="1024"
                  />
                </div>
                <div className="celebration-secondary-frame gsap-reveal-frame">
                  <img
                    src="/assets/Celebrate_your_birthday_at_Mai.webp"
                    alt="Birthday family gathering at Maitri Katta"
                    className="celebration-img"
                    loading="lazy"
                    width="1080"
                    height="1080"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 07 — FINAL CTA ("YOUR TABLE IS WAITING.")
            ========================================================================= */}
        <section className="final-cta-section" aria-label="Reserve or Order">
          <div className="final-cta-bg-wrap" aria-hidden="true">
            <img
              src="/assets/real/maitri-garden-lantern-hall.webp"
              alt="Maitri Katta lantern-lit dining hall and cushioned family booths"
              className="final-cta-bg-img"
              loading="lazy"
              width="1376"
              height="768"
            />
            <div className="final-cta-scrim" />
          </div>

          <div className="container-editorial final-cta-foreground gsap-stagger-block">
            <h2 className="final-cta-headline gsap-stagger-item">
              YOUR TABLE IS WAITING.
            </h2>
            <p className="final-cta-subcopy gsap-stagger-item">
              Open daily 12:00 PM – 12:00 AM · Pawar Section, Near Panvelkar Green City, Ambernath East.
            </p>

            <div className="final-cta-buttons gsap-stagger-item">
              <Link to="/contact#reserve" className="btn-editorial-primary">
                <Calendar size={16} />
                <span>Book a Table</span>
              </Link>

              <a
                href={RESTAURANT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial-yellow"
              >
                <MessageCircle size={16} />
                <span>Order on WhatsApp</span>
              </a>

              <a
                href={RESTAURANT_INFO.address.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial-outline-light"
              >
                <MapPin size={16} />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 08 — VERIFIED CUSTOMER GOOGLE REVIEWS (TOP 9 AT LAST)
            ========================================================================= */}
        <CustomerReviewsSection
          limit={9}
          kicker="VERIFIED GOOGLE REVIEWS"
          title="LOVED BY OUR GUESTS."
          subtitle="Real words from families, foodies, and regular katta groups who dine under our Ambernath garden lights."
        />
      </div>
    </EditorialPageTransition>
  );
}
