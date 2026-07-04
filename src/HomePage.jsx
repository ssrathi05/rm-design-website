import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import BookingFormSection from './BookingFormSection.jsx';
import { PhotoPlaceholder, PLACEHOLDER_LABELS } from './PhotoPlaceholder.jsx';
import { heroBackgroundImage } from './galleryData';
import rashmiProfile from './assets/rashmi_profile.JPG';
import birthdayCoverFallback from './assets/birthday/brithdays_cover.jpeg';
import { useGallery } from './hooks/useGallery.js';
import { sectionCover } from './utils/galleryImages.js';
const PHONE = '412-209-5147';
const PHONE_HREF = 'tel:+14122095147';

const BADGES = [
  { label: 'Women-Owned', icon: '♀' },
  { label: 'Custom Designs', icon: '✦' },
  { label: '5.0 Stars', icon: '★' },
  { label: '24 Hours', icon: '◷' },
];

const SERVICES = [
  {
    title: 'Weddings',
    description: 'Your love story deserves the most beautiful backdrop',
    sectionId: 'weddings',
  },
  {
    title: 'Baby Showers',
    description: 'Soft, elegant, perfectly themed — welcome your little one in style',
    sectionId: 'baby-showers',
  },
  {
    title: 'Centerpieces',
    description: 'Custom table decor and floral clusters that elevate every celebration',
    sectionId: 'centerpieces',
  },
  {
    title: 'Graduation',
    description: 'A backdrop as grand as their future',
    sectionId: 'graduation',
  },
  {
    title: 'Birthdays',
    description: 'From first birthdays to milestones — we make every age magical',
    sectionId: 'birthdays',
  },
  {
    title: 'South Asian',
    description: 'Beautiful setups for mehndi, haldi, sangeet, and cultural celebrations',
    sectionId: 'south-asian',
  },
];

const VALUES = [
  'Custom Designs',
  'Always On Time',
  'Clear Communication',
  'Reasonable Pricing',
  'Detail Focused',
  'Repeat Clients',
];

const VISION_ITEMS = [
  'Wedding Decor',
  'Birthday Backdrops',
  'Baby Showers',
  'Graduation Setups',
  'Balloon Arches',
  'Party Hall Transformations',
  'Custom Themed Decor',
];

const REVIEWS = [
  {
    quote:
      'Rashmi listened carefully and helped decide color palette, lights, even cake design. Very easy to work with!',
    author: 'Mega Varun',
  },
  {
    quote:
      'Part of every event for 4 years — jaw dropping designs every single time. Call RM Designs first!',
    author: 'Divya Madan',
  },
  {
    quote:
      'Created exactly what I imagined, arrived on time, very reasonable. Highly recommend!',
    author: 'Vaibhavi Kulkarni',
  },
  {
    quote:
      'Seamless from start to finish. Reasonable pricing, effortless communication, stunning results.',
    author: 'Ramadevi Kalla',
  },
];

const FAQ_ITEMS = [
  {
    question: 'What events do you decorate?',
    answer:
      'We specialize in weddings, baby showers, centerpieces, graduations, birthdays, South Asian celebrations, and fully custom themed decor across Pittsburgh and surrounding areas.',
  },
  {
    question: 'How far in advance should I book?',
    answer:
      'We recommend booking at least 2–3 months in advance for weddings and large events. For smaller celebrations, 3–4 weeks is often enough — reach out and we will do our best to accommodate your date.',
  },
  {
    question: 'Do you offer custom themed decor?',
    answer:
      'Absolutely. Every design is 100% custom — we work with your colors, theme, and vision to create something uniquely yours. No templates, ever.',
  },
  {
    question: 'What areas do you serve?',
    answer:
      'We are based in Pittsburgh, PA and serve the greater Pittsburgh metro area including Oakland, Shadyside, Lawrenceville, Mt. Lebanon, Cranberry Township, and surrounding communities.',
  },
  {
    question: 'How does pricing work?',
    answer:
      'Pricing depends on event size, decor complexity, and setup requirements. We offer reasonable rates with transparent quotes — fill out our inquiry form for a personalized estimate.',
  },
  {
    question: 'Can I see examples of previous work?',
    answer:
      'Yes! Visit our gallery page to see weddings, baby showers, centerpieces, graduations, birthdays, South Asian events, and more.',
  },
];

function FaqAccordion() {  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <div className="section-header">
          <h2>Frequently Asked Questions</h2>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span>{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen ? <div className="faq-answer">{item.answer}</div> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const location = useLocation();
  const { sections: gallerySections } = useGallery();
  const visionPhotoSrc =
    sectionCover(gallerySections, 'birthdays')?.src ?? birthdayCoverFallback;

  useEffect(() => {
    if (location.pathname !== '/') return;

    const runScroll = () => {
      const raw = location.hash;
      if (!raw || raw === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const id = raw.replace(/^#/, '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    const t = window.setTimeout(runScroll, 80);
    return () => window.clearTimeout(t);
  }, [location.pathname, location.hash]);

  return (
    <main id="home">
      <section className="hero-fullscreen" aria-label="Introduction">
        <div className="hero-fullscreen-bg" aria-hidden="true">
          <img src={heroBackgroundImage} alt="" />
          <div className="hero-fullscreen-overlay" />
        </div>

        <div className="hero-fullscreen-content">
          <h1>
            Pittsburgh&apos;s #1 Trusted Event Decorator —{' '}
            <span className="hero-brand italic">RM Designs ✨</span>
          </h1>
          <p className="hero-fullscreen-sub">
            Weddings, birthdays, baby showers, graduations &amp; more — Pittsburgh
            &amp; beyond
          </p>
          <div className="hero-fullscreen-actions">
            <a href={PHONE_HREF} className="btn btn-hero-primary">
              Book Now — {PHONE}
            </a>
            <Link to="/gallery" className="btn btn-hero-outline">
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      <section id="about" className="about-ref-section">
        <div className="container about-ref-inner">
          <figure className="about-ref-photo">
            <img
              src={rashmiProfile}
              alt="Rashmi Maheshwari, founder of RM Designs"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <div className="about-ref-copy">
            <p className="about-ref-eyebrow">Our Story</p>
            <h2>Born From a Love for Beautiful Celebrations</h2>
            <p>
              RM Designs began with founder <strong>Rashmi Maheshwari</strong> and a love of
              hands-on creativity. During the COVID-19 pandemic in 2020, she turned to DIY
              projects at home—and that spark grew into something bigger. What started as
              decorating for small gatherings and family and friends&apos; birthday parties
              soon became a full passion for making milestones feel unforgettable.
            </p>
            <p>
              Today, RM Designs serves Pittsburgh and the surrounding area with decor for
              graduations, anniversaries, cultural celebrations, and so much more. What
              makes the experience special is Rashmi&apos;s one-on-one collaboration with
              every client: each design is tailored to your colors, your culture, and your
              vision, with care taken at every step to bring it to life.
            </p>
            <p className="about-ref-lead">
              We believe every celebration deserves to feel truly special. Our balloon art
              is organic and elegant—fully custom, never generic—with a personal touch from
              first conversation to installation.
            </p>

            <ul className="about-ref-badges">
              {BADGES.map((badge) => (
                <li key={badge.label}>
                  <span className="badge-dot" aria-hidden="true">
                    {badge.icon}
                  </span>
                  {badge.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="services" className="services-ref-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p>
              From grand weddings to intimate gatherings, we provide luxury decor tailored
              to your unique vision.
            </p>
          </div>

          <div className="services-ref-grid">
            {SERVICES.map((service) => {
              const cover = sectionCover(gallerySections, service.sectionId);
              return (
                <article key={service.title} className="service-ref-card">
                  <div className="service-ref-image">
                    {cover ? (
                      <img src={cover.src} alt={service.title} loading="lazy" decoding="async" />
                    ) : (
                      <PhotoPlaceholder label={service.title} />
                    )}
                    <span className="service-ref-badge">Available Now</span>
                  </div>
                  <div className="service-ref-body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="values-section-bg" aria-hidden="true" />
        <div className="container values-section-inner">
          <h2>Where Your Vision Meets Our Creativity</h2>
          <ul className="values-grid">
            {VALUES.map((value) => (
              <li key={value} className="value-item">
                <span className="value-icon" aria-hidden="true">
                  ✦
                </span>
                <h3>{value}</h3>
              </li>
            ))}
          </ul>
          <a href={PHONE_HREF} className="btn btn-hero-outline values-cta">
            Let&apos;s Plan Your Event — {PHONE}
          </a>
        </div>
      </section>

      <section className="vision-section">
        <div className="container vision-inner">
          <div className="vision-copy">
            <h2>
              No Vision Too Big.{' '}
              <span className="italic text-primary">No Detail Too Small.</span>
            </h2>
            <ul className="vision-list">
              {VISION_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a href={PHONE_HREF} className="btn btn-primary">
              Discuss Your Event — {PHONE}
            </a>
          </div>
          <figure className="vision-photo">
            <img
              src={visionPhotoSrc}
              alt="RM Designs birthday decor setup"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <BookingFormSection />

      <section id="reviews" className="reviews-section">
        <div className="container">
          <div className="section-header">
            <h2>
              <span className="review-stars" aria-hidden="true">
                ⭐
              </span>{' '}
              5.0 — 49 Reviews
            </h2>
            <p>See what our beautiful clients have to say</p>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((review) => (
              <blockquote key={review.author} className="review-card">
                <div className="review-stars-row" aria-hidden="true">
                  {'★★★★★'}
                </div>
                <p>&ldquo;{review.quote}&rdquo;</p>
                <footer>— {review.author}</footer>
              </blockquote>
            ))}
          </div>

          <div className="section-cta-wrap">
            <a
              href="https://www.google.com/search?q=RM+Designs+Pittsburgh+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Read All 49 Reviews on Google
            </a>
          </div>
        </div>
      </section>

      <FaqAccordion />
      <section className="instagram-section">
        <div className="container">
          <div className="section-header">
            <h2>
              Follow Our Work{' '}
              <span className="section-sparkle" aria-hidden="true">
                ✨
              </span>
            </h2>
          </div>
          <div className="instagram-grid">
            {gallerySections.slice(0, 4).map((section) => {
              const cover = sectionCover(gallerySections, section.id);
              return (
                <a
                  key={section.id}
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="instagram-card"
                >
                  {cover ? (
                    <img src={cover.src} alt="" loading="lazy" decoding="async" />
                  ) : (
                    <PhotoPlaceholder label={PLACEHOLDER_LABELS.insta} />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
