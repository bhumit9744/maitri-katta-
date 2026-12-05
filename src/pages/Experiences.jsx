import React from 'react';
import { Link } from 'react-router-dom';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import { EditorialPageTransition, EditorialReveal } from '../components/common/MotionPrimitives';
import { Calendar, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';
import './Experiences.css';

const DINING_EXPERIENCES = [
  {
    id: 'garden-lawn',
    tag: 'Open-Air Sanctuary',
    title: 'The Lantern Garden Lawn',
    description:
      'Step beneath canopies of twinkling fairy lights and woven wicker lamps. Surrounded by natural greenery and evening breezes, our open lawn sets the mood for unhurried family dinners.',
    highlights: ['Lush Palms & Fairy Lights', 'Evening Breeze Dining', 'Relaxed Family Tables'],
    image: '/assets/unnamed (6).webp',
  },
  {
    id: 'indoor-hall',
    tag: 'Cozy Cushioned Seating',
    title: 'Lantern Hall & Screenings',
    description:
      'Plush emerald green and mustard yellow sofa booths arranged for effortless comfort—featuring big-screen evening ambience for weekend family outings and live cricket matches.',
    highlights: ['Plush Sofa Booths', 'Large Projector Screen', 'Separate Family & Gents Zones'],
    image: '/assets/real/maitri-garden-lantern-hall.webp',
  },
  {
    id: 'celebrations',
    tag: 'Milestones & Reunions',
    title: 'Birthday & Feast Gatherings',
    description:
      'Whether planning an intimate dinner for eight or a lively anniversary celebration for forty, we curate custom platter spreads and dedicated celebration tables.',
    highlights: ['Custom Feast Platters', 'Cake-Cutting Table Setup', 'Group Table Reservations'],
    image: '/assets/real/maitri-family-dining-mural.webp',
  },
  {
    id: 'retro-katta',
    tag: 'Bollywood Nostalgia',
    title: 'Retro Cinema & Katta Vibes',
    description:
      'Hand-painted Bollywood legends murals, warm brass table lanterns, and classic retro melodies pay homage to the timeless Indian tradition of gathering over chai and kebabs.',
    highlights: ['Hand-Painted Wall Art', 'Warm Brass Lanterns', 'Nostalgic Ambience'],
    image: '/assets/real/maitri-bollywood-legends-mural.webp',
  },
];

export default function Experiences() {
  return (
    <EditorialPageTransition>
      <div className="experiences-page">
        {/* Hero */}
        <section className="experiences-hero" aria-label="Dining Experiences">
          <div className="container-editorial experiences-hero-inner">
            <span className="exp-kicker">LIFE AT MAITRI KATTA</span>
            <h1 className="exp-hero-title">Spaces Crafted for Togetherness.</h1>
            <p className="exp-hero-subtitle">
              From starlit pergolas and cushioned indoor halls to lively birthday tables—discover where Ambernath gathers after sunset.
            </p>
          </div>
        </section>

        {/* Alternating Curated Experience Spreads */}
        <section className="experiences-showcase-section" aria-label="Hospitality Zones">
          <div className="container-editorial">
            <div className="experiences-stack">
              {DINING_EXPERIENCES.map((exp, idx) => (
                <EditorialReveal key={exp.id} delay={0.05 * idx}>
                  <article className={`experience-split-card ${idx % 2 === 1 ? 'is-reversed' : ''}`}>
                    <div className="exp-visual-frame">
                      <img
                        src={exp.image}
                        alt={exp.title}
                        className="exp-photo"
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        width="960"
                        height="680"
                      />
                    </div>

                    <div className="exp-content-body">
                      <span className="exp-card-tag">{exp.tag}</span>
                      <h2 className="exp-card-title">{exp.title}</h2>
                      <p className="exp-card-desc">{exp.description}</p>

                      <ul className="exp-highlights-list">
                        {exp.highlights.map((item) => (
                          <li key={item}>
                            <Sparkles size={13} className="exp-bullet-icon" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="exp-card-actions">
                        <Link to="/contact#reserve" className="btn-editorial-forest">
                          <Calendar size={15} />
                          <span>Reserve This Space</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Closing Invitation */}
        <section className="experiences-cta-band" aria-label="Plan Your Visit">
          <div className="container-editorial exp-cta-card">
            <div className="exp-cta-text">
              <span className="exp-kicker">OPEN DAILY 12 PM – 12 AM</span>
              <h2 className="exp-cta-title">Planning a Celebration?</h2>
              <p className="exp-cta-copy">
                Reach out to our hospitality team on WhatsApp to customize group seating or pre-order signature handis.
              </p>
            </div>

            <div className="exp-cta-buttons">
              <Link to="/menu" className="btn-editorial-outline">
                <span>Browse Menu</span>
                <ArrowRight size={15} />
              </Link>
              <a
                href={RESTAURANT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial-primary"
              >
                <MessageCircle size={16} />
                <span>WhatsApp Hospitality</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </EditorialPageTransition>
  );
}
