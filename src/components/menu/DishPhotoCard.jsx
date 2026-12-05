import React, { memo } from 'react';
import { Plus, Minus } from 'lucide-react';
import { resolveDishImage } from '../../utils/menuMediaMap';

/**
 * Highlights matching search substrings cleanly in Brand Yellow tint.
 */
function HighlightedText({ text, query }) {
  if (!query || !query.trim() || !text) return text;
  const trimmed = query.trim();
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'ig');
  const parts = text.split(regex);

  return parts.map((part, idx) =>
    part.toLowerCase() === trimmed.toLowerCase() ? (
      <mark key={idx} className="menu-match-mark">
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

/**
 * Magazine-style editorial Dish Card supporting 'featured' (signature lead dish)
 * and 'standard' card layouts with real dish food photography.
 */
const DishPhotoCard = memo(function DishPhotoCard({
  dish,
  indexInSection,
  variant = 'standard',
  activeOption,
  dietFilter,
  searchQuery,
  cartQuantity,
  eagerImage = false,
  onSelectOption,
  onAddToCart,
  onUpdateQuantity,
  onOpenDetail,
}) {
  const effectiveIsVeg = (() => {
    if (dish.hasVegOption && dish.hasNonVegOption) {
      if (activeOption?.label?.toLowerCase().includes('non-veg')) return false;
      if (activeOption?.label?.toLowerCase() === 'veg') return true;
      if (dietFilter === 'non-veg') return false;
    }
    return dish.isVeg;
  })();

  const imageSrc = resolveDishImage(dish, indexInSection);
  const displayPrice = dish.isAps
    ? 'APS'
    : `₹${activeOption ? activeOption.price : dish.price}`;

  const servingHint = (() => {
    if (dish.isAps) return dish.servingNote || 'AS PER SIZE';
    if (activeOption) return activeOption.label.toUpperCase();
    if (dish.servingNote && !dish.options) return dish.servingNote;
    return null;
  })();

  const handleAdd = (e) => {
    e.stopPropagation();
    if (dish.isAps) return;
    const payload = effectiveIsVeg === dish.isVeg ? dish : { ...dish, isVeg: effectiveIsVeg };
    onAddToCart(payload, activeOption);
  };

  return (
    <article
      className={`dish-photo-card is-${variant} ${cartQuantity > 0 ? 'is-added' : ''}`}
      onClick={() => onOpenDetail(dish, activeOption, effectiveIsVeg, imageSrc)}
    >
      {/* Visual Food Photography Frame */}
      <div className="dish-card-media-box">
        <img
          src={imageSrc}
          alt={dish.name}
          className="dish-card-photo"
          loading={eagerImage ? 'eager' : 'lazy'}
          decoding="async"
        />
        <div className="dish-card-media-vignette" aria-hidden="true" />

        {/* Subtle Dietary Badge & Featured Tag */}
        <div className="dish-card-top-badges">
          <span
            className={`diet-mark ${effectiveIsVeg ? 'is-veg' : 'is-non-veg'}`}
            title={effectiveIsVeg ? 'Vegetarian' : 'Non-Vegetarian'}
          >
            <span className="diet-mark-dot" />
          </span>

          {variant === 'featured' && (
            <span className="dish-featured-tag">HOUSE SIGNATURE</span>
          )}
        </div>
      </div>

      {/* Editorial Typography & Order Action Body */}
      <div className="dish-card-body">
        <div className="dish-card-copy">
          <h3 className="dish-card-title">
            <HighlightedText text={dish.name} query={searchQuery} />
          </h3>

          {dish.description && (
            <p className="dish-card-desc">
              <HighlightedText text={dish.description} query={searchQuery} />
            </p>
          )}

          {dish.options && dish.options.length > 0 && (
            <div
              className="dish-card-options"
              role="group"
              aria-label={`Portion options for ${dish.name}`}
              onClick={(e) => e.stopPropagation()}
            >
              {dish.options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  className={`dish-opt-chip ${activeOption?.label === opt.label ? 'is-selected' : ''}`}
                  onClick={() => onSelectOption(dish.id, opt)}
                >
                  {opt.label} · ₹{opt.price}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="dish-card-footer" onClick={(e) => e.stopPropagation()}>
          <div className="dish-price-stack">
            <span className={`dish-card-price ${dish.isAps ? 'is-aps' : ''}`}>
              {displayPrice}
            </span>
            {servingHint && <span className="dish-card-serving">{servingHint}</span>}
          </div>

          {!dish.isAps && (
            cartQuantity > 0 ? (
              <div className="dish-card-stepper" role="group" aria-label={`Quantity for ${dish.name}`}>
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(-1)}
                  aria-label={`Decrease quantity for ${dish.name}`}
                >
                  <Minus size={13} />
                </button>
                <span>{cartQuantity}</span>
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(1)}
                  aria-label={`Increase quantity for ${dish.name}`}
                >
                  <Plus size={13} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn-dish-card-add"
                onClick={handleAdd}
                aria-label={`Add ${dish.name} to order`}
              >
                <Plus size={14} strokeWidth={2.2} />
                <span>Add</span>
              </button>
            )
          )}
        </div>
      </div>
    </article>
  );
});

export default DishPhotoCard;
