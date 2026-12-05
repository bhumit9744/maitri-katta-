import React, { useEffect, useRef } from 'react';
import { SECTION_THUMBNAILS } from '../../utils/menuMediaMap';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Horizontal sticky category navigation bar with thumbnail photographs,
 * Brand Yellow active indicator, and smooth auto-centering on scroll.
 */
export default function CategoryThumbNav({
  sections,
  activeSectionId,
  onSelectSection,
}) {
  const scrollerRef = useRef(null);
  const tabRefs = useRef({});

  // Smoothly keep the currently visible section's pill centered in the horizontal nav
  useEffect(() => {
    const scroller = scrollerRef.current;
    const activeTab = tabRefs.current[activeSectionId];
    if (!scroller || !activeTab) return;

    const targetLeft = Math.max(
      0,
      activeTab.offsetLeft - scroller.clientWidth / 2 + activeTab.offsetWidth / 2
    );

    scroller.scrollTo({
      left: targetLeft,
      behavior: 'smooth',
    });
  }, [activeSectionId]);

  const scrollStrip = (direction) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollBy({
      left: direction * 280,
      behavior: 'smooth',
    });
  };

  return (
    <div className="category-thumb-sticky-bar" role="navigation" aria-label="Menu Chapters">
      <div className="menu-editorial-container category-thumb-inner">
        <button
          type="button"
          className="thumb-nav-arrow is-prev"
          onClick={() => scrollStrip(-1)}
          aria-label="Scroll categories left"
        >
          <ChevronLeft size={16} />
        </button>

        <div ref={scrollerRef} className="category-thumb-scroller">
          {sections.map((sec) => {
            const isActive = activeSectionId === sec.id;
            const thumb = SECTION_THUMBNAILS[sec.id] || '/assets/real/dish-tandoori-feast-flatlay.webp';

            return (
              <button
                key={sec.id}
                ref={(el) => {
                  if (el) tabRefs.current[sec.id] = el;
                }}
                type="button"
                onClick={() => onSelectSection(sec.id)}
                className={`category-thumb-pill ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="thumb-circle-frame">
                  <img
                    src={thumb}
                    alt=""
                    width="34"
                    height="34"
                    loading="eager"
                  />
                </span>
                <span className="thumb-pill-copy">
                  <span className="thumb-pill-num">{sec.number}</span>
                  <span className="thumb-pill-title">{sec.title}</span>
                </span>
                {isActive && <span className="thumb-yellow-bar" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="thumb-nav-arrow is-next"
          onClick={() => scrollStrip(1)}
          aria-label="Scroll categories right"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
