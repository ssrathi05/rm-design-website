import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookingButton } from './BookingButton.jsx';
import storyPortrait from './assets/story-portrait.jpg';
import portfolioBabyShower from './assets/baby shower/babyshower_cover.jpg';
import portfolioBirthday from './assets/birthday/birthdays_cover.jpg';
import portfolioWedding from './assets/wedding/wedding_cover.jpg';
import portfolioGraduation from './assets/graduation/graduation_cover.jpg';
import portfolioSouthAsian from './assets/south asain/southasian_cover.jpg';
import portfolioAnniversary from './assets/anniversarry/anniversarry_cover.jpg';

const PORTFOLIO_ITEMS = [
  {
    sectionId: 'baby-showers',
    title: 'Baby Showers',
    caption: 'Sage & Gold Birthday Garland',
    image: portfolioBabyShower,
  },
  {
    sectionId: 'birthdays',
    title: 'Birthdays',
    caption: 'Gender Reveal Arch & Backdrop',
    image: portfolioBirthday,
  },
  {
    sectionId: 'weddings',
    title: 'Weddings',
    caption: 'Bridal Shower Hoop Arch',
    image: portfolioWedding,
  },
  {
    sectionId: 'graduation',
    title: 'Graduation',
    caption: 'Birthday Arch Backdrop Package',
    image: portfolioGraduation,
  },
  {
    sectionId: 'south-asian-events',
    title: 'South Asian Events',
    caption: 'Centrepiece Clusters Sage & Gold',
    image: portfolioSouthAsian,
  },
  {
    sectionId: 'anniversaries',
    title: 'Anniversaries',
    caption: 'Dusty Rose Baby Shower Arch',
    image: portfolioAnniversary,
  },
];

const COVERAGE_CITIES = [
  'Pittsburgh',
  'Oakland',
  'Shadyside',
  'Lawrenceville',
  'South Side',
  'North Side',
  'Mt. Lebanon',
  'Cranberry Township',
  'Monroeville',
  'Bethel Park',
  '& Surrounding PA Areas',
];

export default function HomePage() {
  const location = useLocation();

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
      <section className="hero-section" aria-label="Introduction">
        <div className="hero-text">
          <p className="eyebrow">Serving Pittsburgh, PA & Surrounding Areas</p>

          <h1>Bringing Your Celebration Vision to Life</h1>

          <p className="hero-description">
            Custom balloon garlands, elegant arches, backdrop packages, and event
            styling for birthdays, baby showers, bridal showers, graduations,
            weddings, and special celebrations across Pittsburgh. We also love
            creating decor for South Asian events, including mehndi, haldi,
            sangeet, and other culturally rich celebrations.
          </p>

          <div className="hero-buttons">
            <BookingButton className="primary-button">
              Book Free Consultation
            </BookingButton>
            <a href="#services" className="secondary-button">
              Our Services
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="services-section">
        <div className="section-heading">
          <p className="eyebrow">Our Services</p>
          <h2>Decor designed around your celebration</h2>
          <p>
            From intimate home celebrations to large cultural events, RM Designs creates
            custom setups that match your colors, theme, and vision.
          </p>
        </div>

        <div className="services-grid">
          <div className="service-card">
            <span className="service-number">01</span>
            <h3>Balloon Garlands</h3>
            <p>
              Custom balloon garlands for dessert tables, entrances, backdrops, and
              photo areas.
            </p>
          </div>

          <div className="service-card">
            <span className="service-number">02</span>
            <h3>Arches & Backdrops</h3>
            <p>
              Elegant arches, panels, and backdrop designs for birthdays, showers,
              graduations, and weddings.
            </p>
          </div>

          <div className="service-card">
            <span className="service-number">03</span>
            <h3>South Asian Decor</h3>
            <p>
              Beautiful setups for mehndi, haldi, sangeet, engagements, poojas, and
              wedding celebrations.
            </p>
          </div>

          <div className="service-card">
            <span className="service-number">04</span>
            <h3>Full Event Styling</h3>
            <p>
              Complete decor packages with balloons, florals, signs, table decor, and
              custom details.
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="story-section" aria-labelledby="story-heading">
        <div className="story-inner">
          <div className="story-copy">
            <p className="eyebrow">Our Story</p>
            <h2 id="story-heading">Born From a Love for Beautiful Celebrations</h2>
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
            <p className="story-lead">
              We believe every celebration deserves to feel truly special. Our balloon art
              is organic and elegant—fully custom, never generic—with a personal touch from
              first conversation to installation.
            </p>
            <a href="#about" className="story-cta">
              Learn Our Story
            </a>
          </div>

          <div className="story-aside">
            <figure className="story-photo">
              <img
                src={storyPortrait}
                alt="Rashmi Maheshwari, founder of RM Designs"
                width={640}
                height={800}
              />
            </figure>

            <ul className="story-highlights">
              <li>
                <h3>100% Custom Designs</h3>
                <p>
                  No templates. Every garland and arch is designed specifically for your
                  vision.
                </p>
              </li>
              <li>
                <h3>Full Delivery &amp; Setup</h3>
                <p>
                  We handle everything—delivery, installation, and breakdown included.
                </p>
              </li>
              <li>
                <h3>Free Consultation &amp; Custom Mockup</h3>
                <p>
                  Book a free consultation and receive a custom design mockup before you
                  commit.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="process" className="process-section" aria-labelledby="process-heading">
        <div className="section-heading">
          <p className="eyebrow">The Process</p>
          <h2 id="process-heading">How to Book Your Dream Décor</h2>
          <p>
            Three simple steps from vision to stunning, event-ready décor.
          </p>
        </div>

        <ol className="process-steps">
          <li className="process-step">
            <span className="process-step-number" aria-hidden="true">
              01
            </span>
            <h3>Free Consultation</h3>
            <p>
              Tell us your vision — event date, color palette, and theme. We provide a
              free custom mockup so you see your design before booking.
            </p>
          </li>
          <li className="process-step">
            <span className="process-step-number" aria-hidden="true">
              02
            </span>
            <h3>Secure Your Date</h3>
            <p>
              A 50% deposit secures your event date and begins your design process. We
              recommend booking at least 3 months in advance.
            </p>
          </li>
          <li className="process-step">
            <span className="process-step-number" aria-hidden="true">
              03
            </span>
            <h3>Sit Back &amp; Celebrate</h3>
            <p>
              We arrive, set up everything, and leave your space looking stunning. You
              enjoy every moment — no setup stress, just beautiful décor.
            </p>
          </li>
        </ol>
      </section>

      <section id="portfolio" className="portfolio-section" aria-labelledby="portfolio-heading">
        <div className="section-heading">
          <p className="eyebrow">Our Portfolio</p>
          <h2 id="portfolio-heading">Recent Work</h2>
          <p>
            A glimpse of the celebrations we have made unforgettable across Pittsburgh
            and the surrounding area. Tap a category to open the full gallery for that
            style of event.
          </p>
        </div>

        <div className="portfolio-grid">
          {PORTFOLIO_ITEMS.map((item) => (
            <Link
              key={item.title}
              to={`/gallery#${item.sectionId}`}
              className="portfolio-card-link"
            >
              <article className="portfolio-card">
                <img
                  src={item.image}
                  alt={`${item.title}: ${item.caption}`}
                  className="portfolio-thumb"
                  loading="lazy"
                  decoding="async"
                />
                <div className="portfolio-card-body">
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="portfolio-cta-wrap">
          <Link className="portfolio-cta secondary-button" to="/gallery">
            View Full Gallery
          </Link>
        </div>
      </section>

      <section id="coverage" className="coverage-section" aria-labelledby="coverage-heading">
        <div className="section-heading">
          <p className="eyebrow">Service Coverage</p>
          <h2 id="coverage-heading">Proudly Serving Pittsburgh, PA</h2>
          <p>
            Based in Pittsburgh, PA — delivering and installing balloon décor across the
            greater Pittsburgh metro area.
          </p>
        </div>

        <ul className="coverage-cities">
          {COVERAGE_CITIES.map((city) => (
            <li key={city}>{city}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
