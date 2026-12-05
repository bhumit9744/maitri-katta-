import React, { memo } from 'react';
import DishPhotoCard from './DishPhotoCard';

/**
 * Resolves the active option and cart quantity for a dish.
 */
function resolveDishState(dish, selectedOptions, dietFilter, cartMap) {
  const defaultOpt = (() => {
    if (!dish.options || dish.options.length === 0) return null;
    if (dietFilter === 'non-veg' && dish.hasNonVegOption) {
      return (
        dish.options.find((o) => o.label.toLowerCase().includes('non-veg')) ||
        dish.options[0]
      );
    }
    return dish.options[0];
  })();

  const activeOpt = selectedOptions[dish.id] || defaultOpt;
  const optionLabel = activeOpt?.label || 'default';
  const cartKey = `${dish.id}_${optionLabel}`;
  const cartQty = cartMap[cartKey] || 0;

  return { activeOpt, cartKey, cartQty };
}

/**
 * Art-directed category chapter featuring asymmetric featured dish composition
 * paired with a responsive editorial food photography grid.
 */
const EditorialMenuSection = memo(function EditorialMenuSection({
  section,
  sectionIndex,
  items,
  selectedOptions,
  dietFilter,
  searchQuery,
  cartMap,
  onSelectOption,
  onAddToCart,
  onUpdateQuantity,
  onOpenDetail,
}) {
  // Choose signature lead card (prefer a dish with explicit image or chef signature keyword)
  const sortedItems = items;
  const hasAsymmetricShowcase = sortedItems.length >= 3 && !searchQuery.trim();
  const featuredDish = hasAsymmetricShowcase ? sortedItems[0] : null;
  const companionDishes = hasAsymmetricShowcase ? sortedItems.slice(1, 3) : [];
  const gridDishes = hasAsymmetricShowcase ? sortedItems.slice(3) : sortedItems;

  const isCreamBand = sectionIndex % 2 === 1;
  const isFirstSection = sectionIndex === 0;

  const renderCard = (dish, idx, variant = 'standard') => {
    const { activeOpt, cartKey, cartQty } = resolveDishState(
      dish,
      selectedOptions,
      dietFilter,
      cartMap
    );

    return (
      <DishPhotoCard
        key={dish.id}
        dish={dish}
        indexInSection={idx}
        variant={variant}
        activeOption={activeOpt}
        dietFilter={dietFilter}
        searchQuery={searchQuery}
        cartQuantity={cartQty}
        eagerImage={isFirstSection && idx < 4}
        onSelectOption={onSelectOption}
        onAddToCart={onAddToCart}
        onUpdateQuantity={(delta) => onUpdateQuantity(cartKey, cartQty + delta)}
        onOpenDetail={onOpenDetail}
      />
    );
  };

  return (
    <section
      id={`menu-section-${section.id}`}
      data-section-id={section.id}
      className={`editorial-category-band ${isCreamBand ? 'is-cream-surface' : 'is-ivory-surface'}`}
      aria-labelledby={`chapter-heading-${section.id}`}
    >
      <div className="menu-editorial-container">
        {/* Category Header with Serif Display Title & Short Editorial Introduction */}
        <header className="chapter-header-block">
          <div className="chapter-kicker-row">
            <span className="chapter-num-badge">{section.number}</span>
            <span className="chapter-group-tag">{section.group}</span>
            <span className="chapter-count-meta">{items.length} Creations</span>
          </div>

          <h2 id={`chapter-heading-${section.id}`} className="chapter-display-heading">
            {section.title}
          </h2>

          {section.tagline && (
            <p className="chapter-intro-copy">{section.tagline}</p>
          )}

          {section.note && (
            <p className="chapter-chef-note">{section.note}</p>
          )}

          <div className="chapter-botanical-divider" aria-hidden="true">
            <span className="divider-line" />
            <span className="divider-leaf">✦</span>
            <span className="divider-line" />
          </div>
        </header>

        {/* Asymmetric Top Editorial Composition (1 Large Featured + 2 Supporting) */}
        {hasAsymmetricShowcase && featuredDish && (
          <div className="chapter-featured-composition">
            <div className="composition-lead-col">
              {renderCard(featuredDish, 0, 'featured')}
            </div>
            <div className="composition-side-stack">
              {companionDishes.map((dish, idx) => renderCard(dish, idx + 1, 'companion'))}
            </div>
          </div>
        )}

        {/* Responsive Magazine Food Photography Grid */}
        {gridDishes.length > 0 && (
          <div className="chapter-photo-grid">
            {gridDishes.map((dish, idx) =>
              renderCard(dish, hasAsymmetricShowcase ? idx + 3 : idx, 'standard')
            )}
          </div>
        )}
      </div>
    </section>
  );
});

export default EditorialMenuSection;
