import React from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';

/**
 * Animated subtle botanical SVG corner motif for the Menu Hero.
 */
function BotanicalAccent({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.28">
        <path d="M24 156 C52 108 94 64 148 28" />
        <path d="M62 114 C44 102 36 86 38 72 C52 76 62 92 62 114 Z" />
        <path d="M84 90 C104 82 120 84 132 94 C118 106 100 104 84 90 Z" />
        <path d="M108 66 C94 50 92 34 98 22 C110 30 116 46 108 66 Z" />
        <circle cx="152" cy="24" r="3" />
      </g>
    </svg>
  );
}

/**
 * Art-directed full-width editorial hero introducing Maitri Katta's culinary menu,
 * featuring full-bleed feast photography, subtle botanical art, search, and diet filter.
 */
export default function MenuHero({
  searchQuery,
  onSearchChange,
  dietFilter,
  onDietFilterChange,
  totalDishesCount,
  totalSectionsCount,
}) {
  return (
    <header className="menu-visual-hero" aria-label="Menu Introduction">
      {/* Full-width background restaurant food photograph with warm espresso overlay */}
      <div className="menu-hero-backdrop" aria-hidden="true">
        <motion.img
          initial={{ scale: 1.08, opacity: 0.82 }}
          animate={{ scale: 1.0, opacity: 1 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          src="/assets/real/dish-tandoori-feast-flatlay.webp"
          alt=""
          className="menu-hero-bg-img"
          loading="eager"
        />
        <div className="menu-hero-scrim" />
      </div>

      {/* Subtle animated botanical accents */}
      <motion.div
        className="menu-hero-botanical-wrap is-left"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <BotanicalAccent className="menu-hero-botanical-svg" />
      </motion.div>

      <motion.div
        className="menu-hero-botanical-wrap is-right"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <BotanicalAccent className="menu-hero-botanical-svg" />
      </motion.div>

      <div className="menu-editorial-container menu-hero-foreground">
        {/* Small Maitri Katta Identity Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="menu-hero-brand-pill"
        >
          <span className="marathi-accent">मैत्री कट्टा</span>
          <span className="hero-pill-sep">·</span>
          <span>CULINARY JOURNAL · {totalSectionsCount} CHAPTERS · {totalDishesCount} DISHES</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="menu-hero-headline"
        >
          A Feast of Flavours.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="menu-hero-intro"
        >
          From smoky charcoal tandoor skewers and stone-ground Agri-Malvani handis to sizzling wok classics and saffron dum biryanis—explore every dish crafted in our Ambernath kitchen.
        </motion.p>

        {/* Minimal Editorial Search & Veg / Non-Veg Controls */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24 }}
          className="menu-hero-controls"
        >
          <div className="menu-hero-search">
            <Search size={16} className="menu-hero-search-icon" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search dishes, lapeta, biryani, tandoor..."
              aria-label="Search menu dishes"
              className="menu-hero-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="menu-hero-search-clear"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="menu-hero-diet-group" role="group" aria-label="Filter dishes by diet">
            <button
              type="button"
              className={`hero-diet-pill ${dietFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => onDietFilterChange('all')}
            >
              All Dishes
            </button>
            <button
              type="button"
              className={`hero-diet-pill ${dietFilter === 'veg' ? 'is-active' : ''}`}
              onClick={() => onDietFilterChange('veg')}
            >
              <span className="diet-mark is-veg" aria-hidden="true">
                <span className="diet-mark-dot" />
              </span>
              <span>Veg</span>
            </button>
            <button
              type="button"
              className={`hero-diet-pill ${dietFilter === 'non-veg' ? 'is-active' : ''}`}
              onClick={() => onDietFilterChange('non-veg')}
            >
              <span className="diet-mark is-non-veg" aria-hidden="true">
                <span className="diet-mark-dot" />
              </span>
              <span>Non-Veg</span>
            </button>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
