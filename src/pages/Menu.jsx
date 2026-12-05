import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCart } from '../context/CartContext';
import { MENU_SECTIONS, MENU_ITEMS } from '../data/menuData';
import { EditorialPageTransition } from '../components/common/MotionPrimitives';
import MenuHero from '../components/menu/MenuHero';
import CategoryThumbNav from '../components/menu/CategoryThumbNav';
import EditorialMenuSection from '../components/menu/EditorialMenuSection';
import DishDetailModal from '../components/menu/DishDetailModal';
import { ShoppingBag, MessageCircle, ArrowUp } from 'lucide-react';
import './Menu.css';

gsap.registerPlugin(ScrollTrigger);

const SECTION_BY_ID = MENU_SECTIONS.reduce((acc, sec) => {
  acc[sec.id] = sec;
  return acc;
}, {});

export default function Menu() {
  const {
    items: cartItems,
    addToCart,
    updateQuantity,
    openCart,
    totalCount,
    grandTotal,
    getWhatsAppOrderUrl,
  } = useCart();

  const [searchParams] = useSearchParams();
  const urlCat = searchParams.get('category') || '';

  const [searchQuery, setSearchQuery] = useState('');
  const [dietFilter, setDietFilter] = useState('all'); // 'all' | 'veg' | 'non-veg'
  const [selectedOptions, setSelectedOptions] = useState({});
  const [detailState, setDetailState] = useState(null);
  const [activeSectionId, setActiveSectionId] = useState(() => {
    if (urlCat) {
      const match = MENU_SECTIONS.find(
        (s) => s.id === urlCat || s.homeCategory === urlCat
      );
      if (match) return match.id;
    }
    return MENU_SECTIONS[0]?.id || 'soups';
  });

  const pageRootRef = useRef(null);
  const isProgrammaticScrollRef = useRef(false);
  const scrollTimerRef = useRef(null);
  const handledUrlCatRef = useRef('');

  // Smoothly scroll to a menu chapter band with sticky pill + category nav offset
  const scrollToSection = useCallback((sectionId) => {
    const el = document.getElementById(`menu-section-${sectionId}`);
    if (!el) return;

    isProgrammaticScrollRef.current = true;
    clearTimeout(scrollTimerRef.current);

    const headerOffset = window.innerWidth <= 900 ? 155 : 162;
    const targetTop = el.getBoundingClientRect().top + window.scrollY - headerOffset;

    if (window.__maitriLenis && typeof window.__maitriLenis.scrollTo === 'function') {
      window.__maitriLenis.scrollTo(Math.max(0, targetTop), { duration: 0.72 });
    } else {
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    }

    scrollTimerRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 850);
  }, []);

  const scrollToTop = useCallback(() => {
    isProgrammaticScrollRef.current = true;
    clearTimeout(scrollTimerRef.current);

    if (window.__maitriLenis && typeof window.__maitriLenis.scrollTo === 'function') {
      window.__maitriLenis.scrollTo(0, { duration: 0.68 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    scrollTimerRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 800);
  }, []);

  // Support deep links (?category=agri, ?category=tandoor, etc.)
  useEffect(() => {
    if (!urlCat || handledUrlCatRef.current === urlCat) return;
    const match = MENU_SECTIONS.find(
      (s) => s.id === urlCat || s.homeCategory === urlCat
    );
    if (match) {
      handledUrlCatRef.current = urlCat;
      const t = setTimeout(() => scrollToSection(match.id), 240);
      return () => clearTimeout(t);
    }
  }, [urlCat, scrollToSection]);

  // Filter existing MENU_ITEMS cleanly
  const matchingItems = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();

    return MENU_ITEMS.filter((item) => {
      if (dietFilter === 'veg' && !item.isVeg && !item.hasVegOption) return false;
      if (dietFilter === 'non-veg' && item.isVeg && !item.hasNonVegOption) return false;

      if (trimmed) {
        const sec = SECTION_BY_ID[item.sectionId];
        return (
          item.name.toLowerCase().includes(trimmed) ||
          (item.description && item.description.toLowerCase().includes(trimmed)) ||
          (sec && sec.title.toLowerCase().includes(trimmed)) ||
          (sec && sec.group.toLowerCase().includes(trimmed))
        );
      }

      return true;
    });
  }, [dietFilter, searchQuery]);

  // Build visible visual chapters
  const visibleSections = useMemo(() => {
    return MENU_SECTIONS.map((sec) => ({
      ...sec,
      items: matchingItems.filter((item) => item.sectionId === sec.id),
    })).filter((sec) => sec.items.length > 0);
  }, [matchingItems]);

  // Fast O(1) lookup of cart items by cartKey
  const cartMap = useMemo(() => {
    const map = {};
    cartItems.forEach((ci) => {
      map[ci.cartKey] = ci.quantity;
    });
    return map;
  }, [cartItems]);

  const effectiveActiveSectionId = useMemo(() => {
    if (visibleSections.length === 0) return activeSectionId;
    return visibleSections.some((s) => s.id === activeSectionId)
      ? activeSectionId
      : visibleSections[0].id;
  }, [visibleSections, activeSectionId]);

  // IntersectionObserver for automatic active category indicator during scrolling
  useEffect(() => {
    if (visibleSections.length === 0) return;

    const sectionElements = visibleSections
      .map((s) => document.getElementById(`menu-section-${s.id}`))
      .filter(Boolean);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScrollRef.current) return;

        const intersecting = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (intersecting.length > 0) {
          const secId = intersecting[0].target.getAttribute('data-section-id');
          if (secId) {
            setActiveSectionId(secId);
          }
        }
      },
      {
        root: null,
        rootMargin: '-170px 0px -60% 0px',
        threshold: 0,
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [visibleSections]);

  // Restrained GSAP ScrollTrigger staggered chapter reveals
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || searchQuery.trim()) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.chapter-header-block').forEach((header) => {
        gsap.fromTo(
          header,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: header,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, pageRootRef);

    return () => ctx.revert();
  }, [dietFilter, searchQuery]);

  const handleSelectOption = useCallback((dishId, opt) => {
    setSelectedOptions((prev) => ({ ...prev, [dishId]: opt }));
  }, []);

  const handleModalSelectOption = useCallback(
    (dish, opt) => {
      handleSelectOption(dish.id, opt);
      const isNonVeg =
        dish.hasVegOption && dish.hasNonVegOption
          ? opt.label.toLowerCase().includes('non-veg')
          : !dish.isVeg;
      setDetailState((prev) =>
        prev ? { ...prev, activeOption: opt, effectiveIsVeg: !isNonVeg } : prev
      );
    },
    [handleSelectOption]
  );

  const handleSelectSection = useCallback(
    (sectionId) => {
      setActiveSectionId(sectionId);
      if (searchQuery.trim()) {
        setSearchQuery('');
        setTimeout(() => scrollToSection(sectionId), 100);
      } else {
        scrollToSection(sectionId);
      }
    },
    [searchQuery, scrollToSection]
  );

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setDietFilter('all');
    setActiveSectionId(MENU_SECTIONS[0]?.id || 'soups');
    scrollToTop();
  }, [scrollToTop]);

  const handleOpenDetail = useCallback((dish, activeOption, effectiveIsVeg, imageSrc) => {
    setDetailState({ dish, activeOption, effectiveIsVeg, imageSrc });
  }, []);

  return (
    <EditorialPageTransition>
      <div ref={pageRootRef} className="magazine-menu-page">
        {/* A. Editorial Visual Menu Hero */}
        <MenuHero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          dietFilter={dietFilter}
          onDietFilterChange={setDietFilter}
          totalDishesCount={MENU_ITEMS.length}
          totalSectionsCount={MENU_SECTIONS.length}
        />

        {/* B. Horizontal Sticky Category Navigation with Food Thumbnails */}
        <CategoryThumbNav
          sections={MENU_SECTIONS}
          activeSectionId={effectiveActiveSectionId}
          onSelectSection={handleSelectSection}
        />

        {/* Live Search Result Count Ribbon when searching */}
        {searchQuery.trim() && (
          <div className="menu-search-banner">
            <div className="menu-editorial-container menu-search-banner-inner">
              <span>
                Showing <strong>{matchingItems.length}</strong>{' '}
                {matchingItems.length === 1 ? 'creation' : 'creations'} matching “
                {searchQuery.trim()}”
              </span>
              <button
                type="button"
                onClick={handleResetFilters}
                className="btn-clear-search-pill"
              >
                Reset Search
              </button>
            </div>
          </div>
        )}

        {/* C. Visual Food Category Chapters */}
        <main className="magazine-menu-main" aria-label="Menu Categories Showcase">
          {visibleSections.length === 0 ? (
            <div className="menu-editorial-container">
              <div className="menu-empty-editorial">
                <h2 className="empty-editorial-title">No matching dishes found</h2>
                <p className="empty-editorial-sub">
                  Try another dish keyword or return to explore all {MENU_ITEMS.length} creations.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="btn-reset-menu-editorial"
                >
                  Explore Full Menu
                </button>
              </div>
            </div>
          ) : (
            visibleSections.map((section, idx) => (
              <EditorialMenuSection
                key={section.id}
                section={section}
                sectionIndex={idx}
                items={section.items}
                selectedOptions={selectedOptions}
                dietFilter={dietFilter}
                searchQuery={searchQuery}
                cartMap={cartMap}
                onSelectOption={handleSelectOption}
                onAddToCart={addToCart}
                onUpdateQuantity={updateQuantity}
                onOpenDetail={handleOpenDetail}
              />
            ))
          )}
        </main>

        {/* Closing Editorial Menu Ribbon */}
        <section className="menu-closing-editorial-band" aria-label="Return to Menu Top">
          <div className="menu-editorial-container menu-closing-inner">
            <p className="menu-closing-quote">
              “Good food brings everyone to the table; warm company keeps them there.”
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="btn-back-top-editorial"
            >
              <span>Back to Top</span>
              <ArrowUp size={15} />
            </button>
          </div>
        </section>

        {/* Optional Dish Detail Sheet Modal */}
        <DishDetailModal
          detailState={detailState}
          onClose={() => setDetailState(null)}
          onSelectOption={handleModalSelectOption}
          onAddToCart={addToCart}
        />

        {/* Subtle Floating Order Summary Dock when items > 0 */}
        {totalCount > 0 && (
          <aside className="menu-floating-cart-dock" aria-label="Your Order Summary">
            <div className="dock-inner-pill">
              <div className="dock-left-info">
                <ShoppingBag size={17} className="dock-bag-icon" />
                <span className="dock-count">
                  {totalCount} {totalCount === 1 ? 'Dish' : 'Dishes'}
                </span>
                <span className="dock-sep">·</span>
                <span className="dock-total">₹{grandTotal}</span>
              </div>

              <div className="dock-right-actions">
                <button type="button" className="btn-dock-view" onClick={openCart}>
                  View Order
                </button>
                <a
                  href={getWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dock-whatsapp"
                >
                  <MessageCircle size={15} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </aside>
        )}
      </div>
    </EditorialPageTransition>
  );
}
