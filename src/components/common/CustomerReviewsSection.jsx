import React from 'react';
import { motion } from 'framer-motion';
import { Star, Award, ArrowUpRight, Quote } from 'lucide-react';
import { GOOGLE_REVIEWS_DATA } from '../../data/googleReviews';
import './CustomerReviewsSection.css';

function renderStars(count) {
  return Array.from({ length: 5 }, (_, i) => {
    const filled = i < count;
    return (
      <Star
        key={i}
        size={14}
        className={`review-star-icon ${filled ? 'is-filled' : 'is-empty'}`}
        fill={filled ? '#FFC928' : 'none'}
        stroke={filled ? '#FFC928' : 'rgba(41, 37, 31, 0.25)'}
      />
    );
  });
}

export default function CustomerReviewsSection({
  limit = 9,
  kicker = 'VERIFIED GOOGLE REVIEWS',
  title = 'LOVED BY OUR GUESTS.',
  subtitle = 'Real stories, five-star plates, and heartfelt hospitality from families and friends across Ambernath and Badlapur.',
  sectionId = 'customer-reviews',
}) {
  const visibleReviews = GOOGLE_REVIEWS_DATA.reviews.slice(0, limit);

  return (
    <section className="customer-reviews-section" id={sectionId} aria-label="Customer Google Reviews">
      <div className="container-editorial">
        {/* Top Rating Summary Header */}
        <div className="reviews-top-summary">
          <div className="reviews-heading-col">
            <span className="editorial-eyebrow">{kicker}</span>
            <h2 className="editorial-section-title">{title}</h2>
            <p className="reviews-lead-copy">{subtitle}</p>
          </div>

          <div className="reviews-google-card">
            <div className="google-score-lockup">
              <div className="google-big-rating">{GOOGLE_REVIEWS_DATA.googleRating}</div>
              <div className="google-score-meta">
                <div className="google-stars-row" aria-label="4.1 out of 5 stars">
                  {renderStars(5)}
                </div>
                <div className="google-reviews-total">
                  <strong>{GOOGLE_REVIEWS_DATA.totalReviewsCount}</strong> Verified Google Reviews
                </div>
              </div>
            </div>

            <div className="reviews-subscore-chips">
              <span>Food <strong>{GOOGLE_REVIEWS_DATA.breakdown.food}</strong></span>
              <span>Ambience <strong>{GOOGLE_REVIEWS_DATA.breakdown.ambience}</strong></span>
              <span>Service <strong>{GOOGLE_REVIEWS_DATA.breakdown.service}</strong></span>
              <span>Value <strong>{GOOGLE_REVIEWS_DATA.breakdown.value}</strong></span>
            </div>

            <a
              href={GOOGLE_REVIEWS_DATA.googleMapsReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial-primary btn-google-reviews-cta"
            >
              <span>Read & Review on Google</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="reviews-masonry-grid">
          {visibleReviews.map((rev, idx) => (
            <motion.article
              key={rev.id}
              className="review-editorial-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: Math.min(idx % 6, 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Reviewer Header */}
              <div className="review-card-head">
                <div className="review-author-group">
                  <div
                    className="review-avatar-circle"
                    style={{ backgroundColor: rev.accentColor || '#D92520' }}
                    aria-hidden="true"
                  >
                    {rev.initial}
                    {rev.isLocalGuide && (
                      <span className="review-local-badge" title="Google Local Guide">
                        <Award size={9} />
                      </span>
                    )}
                  </div>
                  <div className="review-author-info">
                    <h3 className="review-author-name">{rev.author}</h3>
                    <span className="review-author-stats">{rev.reviewsCount}</span>
                  </div>
                </div>

                <Quote size={18} className="review-quote-glyph" aria-hidden="true" />
              </div>

              {/* Rating Stars + Date + Visit Spend */}
              <div className="review-meta-bar">
                <div className="review-stars-inline" aria-label={`${rev.rating} out of 5 stars`}>
                  {renderStars(rev.rating)}
                </div>
                <span className="review-date-label">{rev.date}</span>
                {rev.isNew && <span className="review-new-badge">NEW</span>}
              </div>

              {rev.visitContext && (
                <div className="review-visit-context">{rev.visitContext}</div>
              )}

              {/* Guest Feedback Text */}
              <p className="review-body-text">“{rev.text}”</p>

              {/* Sub-scores & Recommended Dishes */}
              {(rev.scores || (rev.recommendedDishes && rev.recommendedDishes.length > 0)) && (
                <div className="review-tags-block">
                  {rev.scores && (
                    <div className="review-scores-strip">
                      <span>Food: <strong>{rev.scores.food}</strong></span>
                      <span>Service: <strong>{rev.scores.service}</strong></span>
                      <span>Atmosphere: <strong>{rev.scores.atmosphere}</strong></span>
                    </div>
                  )}

                  {rev.recommendedDishes && rev.recommendedDishes.length > 0 && (
                    <div className="review-dish-chips">
                      {rev.recommendedDishes.slice(0, 3).map((dish) => (
                        <span key={dish} className="review-dish-chip">
                          {dish}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Owner Appreciation Reply */}
              {rev.ownerReply && (
                <div className="review-owner-reply">
                  <span className="owner-reply-label">Maitri Katta Owner ·</span>
                  <span className="owner-reply-copy">{rev.ownerReply}</span>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
