
import './App.css'
import logo from "./assets/rmlogo.jpeg";
import storyPortrait from "./assets/story-portrait.jpg";

const PORTFOLIO_ITEMS = [
  {
    title: 'Sage & Gold Birthday',
    caption: 'Sage & Gold Birthday Garland',
    tone: 'sage',
  },
  {
    title: 'Gender Reveal Arch',
    caption: 'Gender Reveal Arch & Backdrop',
    tone: 'sky',
  },
  {
    title: 'Bridal Shower Arch',
    caption: 'Bridal Shower Hoop Arch',
    tone: 'blush',
  },
  {
    title: 'Birthday Arch Package',
    caption: 'Birthday Arch Backdrop Package',
    tone: 'coral',
  },
  {
    title: 'Centrepiece Clusters',
    caption: 'Centrepiece Clusters Sage & Gold',
    tone: 'sage',
  },
  {
    title: 'Baby Shower Arch',
    caption: 'Dusty Rose Baby Shower Arch',
    tone: 'rose',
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

function App() {
  return (
    <div className="website">
      <header className="navbar">
        <a href="#home" className="logo-area">
          <img src={logo} alt="RM Designs logo" className="logo-image" />
          <div className="logo-text">
            <span className="brand-name">RM Designs</span>
            <span className="brand-subtitle">Event Decorator</span>
          </div>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#process">Process</a>
          <a href="#gallery">Gallery</a>
          <a href="#coverage">Coverage</a>
          <a href="#contact" className="book-link">
            Book Now
          </a>
        </nav>
      </header>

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
            <a href="#contact" className="primary-button">
              Book Free Consultation
            </a>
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
              <a href="#contact" className="story-cta">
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

        <section id="gallery" className="portfolio-section" aria-labelledby="portfolio-heading">
          <div className="section-heading">
            <p className="eyebrow">Our Portfolio</p>
            <h2 id="portfolio-heading">Recent Work</h2>
            <p>
              A glimpse of the celebrations we have made unforgettable across Pittsburgh
              and the surrounding area.
            </p>
          </div>

          <div className="portfolio-grid">
            {PORTFOLIO_ITEMS.map((item) => (
              <article key={item.title} className="portfolio-card">
                <div
                  className={`portfolio-thumb portfolio-thumb--${item.tone}`}
                  role="img"
                  aria-label={`${item.title}: ${item.caption}`}
                />
                <div className="portfolio-card-body">
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="portfolio-cta-wrap">
            <a
              className="portfolio-cta secondary-button"
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Full Gallery
            </a>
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

      <footer className="site-footer">
        <section
          id="contact"
          className="footer-cta"
          aria-labelledby="footer-cta-heading"
        >
          <p className="eyebrow">Start Planning Today</p>
          <h2 id="footer-cta-heading">Ready to Make Your Event Unforgettable?</h2>
          <p className="footer-cta-text">
            Book a free consultation and receive a custom design mockup. We respond within
            24 hours.
          </p>
          <div className="footer-cta-actions">
            <a
              className="primary-button"
              href="mailto:hello@rmdesignspgh.com?subject=Free%20consultation%20request"
            >
              Book Free Consultation
            </a>
            <a className="footer-phone-link" href="tel:+14122095147">
              412-209-5147
            </a>
          </div>
        </section>

        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo-area">
              <img
                src={logo}
                alt=""
                className="footer-logo"
                width={56}
                height={56}
                decoding="async"
              />
              <span className="footer-brand-name">RM Designs</span>
            </a>
            <p className="footer-tagline">
              Elegant organic balloon décor for life&apos;s most cherished moments. Based in
              Pittsburgh, PA — serving the greater Pittsburgh area with custom balloon
              garlands, arches, and more.
            </p>
            <div className="footer-social">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                IG
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                FB
              </a>
            </div>
          </div>

          <nav className="footer-col" aria-label="Footer navigation">
            <h3 className="footer-col-title">Navigation</h3>
            <ul className="footer-links">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#gallery">Gallery</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#process">Process</a>
              </li>
              <li>
                <a href="#coverage">Coverage</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Services">
            <h3 className="footer-col-title">Services</h3>
            <ul className="footer-links">
              <li>
                <a href="#services">Balloon Garlands</a>
              </li>
              <li>
                <a href="#services">Balloon Arches</a>
              </li>
              <li>
                <a href="#services">Arch &amp; Backdrop</a>
              </li>
              <li>
                <a href="#services">Centrepieces</a>
              </li>
              <li>
                <a href="#services">South Asian Decor</a>
              </li>
              <li>
                <a href="#services">Full Event Styling</a>
              </li>
            </ul>
          </nav>

          <div className="footer-col">
            <h3 className="footer-col-title">Contact</h3>
            <ul className="footer-contact-list">
              <li>
                <a href="tel:+14122095147">412-209-5147</a>
              </li>
              <li>
                <a href="mailto:hello@rmdesignspgh.com">hello@rmdesignspgh.com</a>
              </li>
              <li>Pittsburgh, PA</li>
              <li>
                <span className="footer-hours-label">Monday – Friday:</span> 9:00 AM – 7:00 PM
              </li>
              <li>
                <span className="footer-hours-label">Saturday – Sunday:</span> 10:00 AM – 6:00
                PM
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} RM Designs. All rights reserved.
          </p>
          <a className="footer-legal-link" href="#">
            Privacy Policy
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;