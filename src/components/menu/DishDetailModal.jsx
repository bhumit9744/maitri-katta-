import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus } from 'lucide-react';
import { resolveDishImage } from '../../utils/menuMediaMap';

/**
 * Clean editorial dish detail modal showing authentic photography,
 * portion selectors, description (where present), and add-to-order action.
 */
export default function DishDetailModal({
  detailState,
  onClose,
  onSelectOption,
  onAddToCart,
}) {
  const dish = detailState?.dish || null;
  const activeOption = detailState?.activeOption || null;
  const effectiveIsVeg = detailState?.effectiveIsVeg ?? dish?.isVeg ?? true;
  const photoSrc = dish ? detailState?.imageSrc || resolveDishImage(dish) : null;

  useEffect(() => {
    if (!dish) return;
    window.__maitriLenis?.stop?.();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
      window.__maitriLenis?.start?.();
    };
  }, [dish, onClose]);

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          className="dish-detail-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={dish.name}
          data-lenis-prevent
        >
          <motion.div
            className="dish-detail-sheet"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="dish-detail-close"
              onClick={onClose}
              aria-label="Close dish details"
            >
              <X size={18} />
            </button>

            {photoSrc && (
              <div className="dish-detail-media">
                <img src={photoSrc} alt={dish.name} loading="eager" />
              </div>
            )}

            <div className="dish-detail-body">
              <div className="dish-detail-diet-row">
                <span className={`diet-mark ${effectiveIsVeg ? 'is-veg' : 'is-non-veg'}`}>
                  <span className="diet-mark-dot" />
                </span>
                <span className="dish-detail-diet-text">
                  {effectiveIsVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                </span>
                {dish.servingNote && (
                  <>
                    <span className="dish-detail-sep">·</span>
                    <span className="dish-detail-serving">{dish.servingNote}</span>
                  </>
                )}
              </div>

              <h3 className="dish-detail-title">{dish.name}</h3>

              {dish.description && (
                <p className="dish-detail-desc">{dish.description}</p>
              )}

              {dish.options && dish.options.length > 0 && (
                <div className="dish-detail-options">
                  <span className="dish-detail-opt-label">Select Variant / Portion</span>
                  <div className="dish-card-options">
                    {dish.options.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        className={`dish-opt-chip ${activeOption?.label === opt.label ? 'is-selected' : ''}`}
                        onClick={() => onSelectOption(dish, opt)}
                      >
                        {opt.label} · ₹{opt.price}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="dish-detail-footer">
                <div className="dish-detail-price">
                  {dish.isAps
                    ? 'APS (As Per Size)'
                    : `₹${activeOption ? activeOption.price : dish.price}`}
                </div>

                {!dish.isAps && (
                  <button
                    type="button"
                    className="btn-dish-detail-add"
                    onClick={() => {
                      const isNonVegOpt = activeOption?.label?.toLowerCase().includes('non-veg');
                      const payload = isNonVegOpt ? { ...dish, isVeg: false } : dish;
                      onAddToCart(payload, activeOption);
                      onClose();
                    }}
                  >
                    <Plus size={15} />
                    <span>Add to Order</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
