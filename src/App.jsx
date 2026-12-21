import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import logo from "./assets/logo.png";
import { submitEnquiry } from "./lib/enquiry.js";
import { site } from "./config/site.js";
import "./App.css";

const slides = [
  { src: "/videos/hero-dj-indian.mp4", label: "DJ parties & nightlife", poster: "/videos/hero-dj-indian-poster.jpg" },
  { src: "/videos/hero-corporate-indian.mp4", label: "Corporate events & conferences", poster: "/videos/hero-corporate-indian-poster.jpg" },
  { src: "https://videos.pexels.com/video-files/16047387/16047387-hd_1920_1080_25fps.mp4", label: "Indian wedding celebration", poster: "https://images.pexels.com/photos/36248926/pexels-photo-36248926.jpeg?auto=compress&cs=tinysrgb&w=1920" },
  { src: "/videos/hero-college-fest-indian.mp4", label: "Indian college fest & packed live crowd", poster: "/videos/hero-college-fest-indian-poster.jpg" },
];
const serviceImages = Array.from({ length: 9 }, (_, i) => `/images/services/service-${i + 1}.webp`);

const services = [
  {
    number: "01",
    title: "Event Production & Management",
    description: "Complete event planning, coordination and execution, shaped around the purpose and scale of your event.",
    includes: ["Planning and event schedules", "Vendor and logistics coordination", "On-ground event execution"],
  },
  {
    number: "02",
    title: "Stage, Sound & Lighting Production",
    description: "The stage, sound and lighting elements that give an event its atmosphere and keep the show moving.",
    includes: ["Stage and production setup", "Sound system coordination", "Lighting and show support"],
  },
  {
    number: "03",
    title: "Camera & Visual Production",
    description: "Visual production and camera coverage planned to support the experience in the room and the moments worth keeping.",
    includes: ["Camera and coverage planning", "Live visual requirements", "Coordination of visual production"],
  },
  {
    number: "04",
    title: "Communication & Event Equipment",
    description: "The essential equipment and communication support that help teams stay connected throughout event operations.",
    includes: ["Event communication equipment", "Technical equipment coordination", "Operational readiness checks"],
  },
  {
    number: "05",
    title: "Artist & Talent Management",
    description: "Talent coordination that connects the right performers and people with the event programme.",
    includes: ["Talent sourcing and coordination", "Artist schedules and requirements", "Event-day artist coordination"],
  },
  {
    number: "06",
    title: "Workforce & Manpower Management",
    description: "Organised event teams with clear responsibilities and on-ground coordination across key areas.",
    includes: ["Staffing and role allocation", "Team briefings and coordination", "On-ground workforce support"],
  },
  {
    number: "07",
    title: "College Festivals & Live Experiences",
    description: "High-energy campus events and live experiences designed to bring people together.",
    includes: ["Festival planning and coordination", "Stage and programme support", "Guest and crowd experience"],
  },
  {
    number: "08",
    title: "Corporate Events & Brand Experiences",
    description: "Considered event experiences for businesses, teams, audiences and brands.",
    includes: ["Corporate event coordination", "Brand event production support", "Guest journey and event flow"],
  },
  {
    number: "09",
    title: "Special Events & Interactive Experiences",
    description: "Distinctive event formats and moments built around your occasion, audience and objectives.",
    includes: ["Concept and experience planning", "Interactive event elements", "Coordination from setup to close"],
  },
];

const galleryItems = [
  { image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1800&q=90", title: "Crowd & connection", note: "The energy of a live audience", shape: "" },
  { image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1800&q=90", title: "Live performance", note: "The moments under the spotlight", shape: "" },
  { image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1800&q=90", title: "Music & atmosphere", note: "Sound, lights and shared moments", shape: "" },
  { image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1800&q=90", title: "Behind the scenes", note: "The production that brings it together", shape: "" },
];

const featuredServices = [services[0], services[4], services[6], services[7]];

const pageNames = {
  "/": "Home",
  "/services": "Our Services",
  "/our-works": "Our Works",
  "/about": "Our Story",
  "/work-together": "Let's Work Together",
  "/contact": "Contact & Information",
};

const pageDescriptions = {
  "/": "Royalt's Creation brings event planning, production, artists and on-ground teams together for live experiences, college festivals, corporate events and celebrations in Bengaluru.",
  "/services": "Explore Royalt's Creation's event production, stage and lighting, visual production, talent, workforce and event management capabilities.",
  "/our-works": "Explore Royalt's Creation event films, project stories and verified collaborators.",
  "/about": "Learn about Royalt's Creation, a Bengaluru-based event production and management company established in 2023.",
  "/work-together": "Share your event brief with Royalt's Creation for event planning, production support, talent coordination and brand experiences.",
  "/contact": "Contact Royalt's Creation in Bengaluru for event enquiries, production requirements, collaborations and general information.",
};

function cleanPath(path) {
  if (!path || path === "/") return "/";
  const cleaned = path.replace(/\/+$/, "") || "/";
  return cleaned === "/projects" ? "/our-works" : cleaned;
}

function Intro() {
  return (
    <motion.div
      className="intro-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
      aria-label="Royalt's Creation loading"
    >
      <motion.img
        src={logo}
        alt="Royalt's Creation"
        className="intro-logo"
        initial={{ opacity: 0, scale: 0.65, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.p
        className="intro-tagline"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.7, ease: "easeOut" }}
      >
        BRINGING EVERY ELEMENT TOGETHER
      </motion.p>
      <motion.div
        className="intro-loader"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.9, duration: 0.8, ease: "easeInOut" }}
      />
    </motion.div>
  );
}

function useInternalLink(navigate) {
  return (event, to) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return;
    event.preventDefault();
    navigate(to);
  };
}

function Navbar({ activePath, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const handleLink = useInternalLink(navigate);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);
  const links = [
    ["Home", "/"],
    ["Our Works", "/our-works"],
    ["Our Services", "/services"],
    ["Our Story", "/about"],
    ["Contact", "/contact"],
  ];

  const go = (event, to) => {
    setMenuOpen(false);
    handleLink(event, to);
  };

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <a href="/" className="brand" onClick={(event) => go(event, "/")} aria-label="Royalt's Creation home">
          <img src={logo} alt="" className="navbar-logo" />
          <span className="brand-wordmark">ROYALT'S <b>CREATION</b></span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span /><span />
        </button>

        <div className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
          {links.map(([label, to]) => (
            <a
              href={to}
              key={to}
              onClick={(event) => go(event, to)}
              className={activePath === to ? "active" : ""}
              aria-current={activePath === to ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </div>

        <a
          className="nav-cta"
          href="/work-together"
          onClick={(event) => go(event, "/work-together")}
        >
          Let's work together
        </a>
      </nav>
    </header>
  );
}

function Footer({ navigate }) {
  const handleLink = useInternalLink(navigate);
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <img src={logo} alt="Royalt's Creation" className="footer-logo" />
          <p>Bringing Every Element Together.</p>
          <span>Bengaluru, India · Since 2023</span>
        </div>
        <div className="footer-column">
          <span className="footer-label">EXPLORE</span>
          <a href="/services" onClick={(e) => handleLink(e, "/services")}>Our Services</a>
          <a href="/our-works" onClick={(e) => handleLink(e, "/our-works")}>Our Works</a>
          <a href="/about" onClick={(e) => handleLink(e, "/about")}>Our Story</a>
        </div>
        <div className="footer-column">
          <span className="footer-label">GET IN TOUCH</span>
          <a href="mailto:info@royaltscreation.com">info@royaltscreation.com</a>
          <div className="footer-contact-numbers"><span>+91 86189 37543</span><span>+91 80922 62811</span></div>
        </div>
        <div className="footer-column">
          <span className="footer-label">FOLLOW ALONG</span>
          <a href="https://www.instagram.com/royalts.experiences/" target="_blank" rel="noreferrer">Instagram</a>
          <span className="footer-gstin">GSTIN: 29QBXPS9514M2ZX</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Royalt's Creation. All rights reserved.</span>
        <span>Made for moments that bring people together.</span>
      </div>
    </footer>
  );
}

function PageFrame({ activePath, navigate, children, className = "" }) {
  return (
    <>
    <a className="skip-link" href="#main">Skip to main content</a>
    <motion.main
      id="main"
      className={`page-frame ${className}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.42, ease: "easeOut" }}
    >
      <Navbar activePath={activePath} navigate={navigate} />
      {children}
      <Footer navigate={navigate} />
    </motion.main>
    </>
  );
}


function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section className="hero-section home-hero" id="home">
      <div className="hero-slideshow" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.div
            key={active}
            className="hero-slide"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1 },
              scale: { duration: 4.5, ease: "linear" },
            }}
          ><video
            className="hero-background-video"
            key={slides[active].src}
            autoPlay muted loop playsInline preload="metadata"
            poster={slides[active].poster}
            onError={(event) => {
              const video = event.currentTarget;
              video.pause();
              video.querySelector("source")?.remove();
              video.removeAttribute("src");
              video.load();
              video.classList.add("hero-video-unavailable");
            }}
          ><source src={slides[active].src} type="video/mp4" /></video></motion.div>
        </AnimatePresence>
      </div>

      <div className="hero-image-overlay" />

      <div className="hero-content home-hero-content">
        <motion.p
          className="home-hero-title"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          EVENTS <span>|</span> ARTISTS
          <br />
          INFLUENCERS <span>|</span> VENUES
        </motion.p>

        <motion.p
          className="home-hero-subtitle"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 1, ease: "easeOut" }}
        >
          Creating Experiences That Bring People Together
        </motion.p>
      </div>

      <div
        className="hero-slide-indicators home-hero-indicators"
        aria-label="Choose hero video"
      >
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            className={index === active ? "hero-dot active" : "hero-dot"}
            onClick={() => setActive(index)}
            aria-label={`Show ${slide.label} video`}
            aria-pressed={index === active}
          />
        ))}
      </div>
    </section>
  );
}


function Eyebrow({ children, light = false }) {
  return <div className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{children}</div>;
}

function SectionTitle({ eyebrow, title, accent, copy, light = false }) {
  return (
    <div className={`section-title ${light ? "section-title-light" : ""}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <div className="section-title-row">
        <h2>{title} {accent && <em>{accent}</em>}</h2>
        {copy && <p>{copy}</p>}
      </div>
    </div>
  );
}

function ServicePreview({ navigate }) {
  const handleLink = useInternalLink(navigate);
  return (
    <section className="home-services section-pad" id="services">
      <div className="content-wrap">
        <SectionTitle
          eyebrow="WHAT WE DO"
          title="Our services, brought together."
          accent="Connected from start to finish."
          copy="From planning and production to talent and on-ground teams, we bring the right capabilities together around your event."
        />
        <div className="home-service-grid">
          {featuredServices.map((service, index) => (
            <motion.a
              className="home-service-card"
              href={`/services#${service.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}
              key={service.number}
              onClick={(e) => handleLink(e, `/services#${service.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
            >
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="card-link-mark"></span>
            </motion.a>
          ))}
        </div>
        <div className="section-end-link">
          <a className="text-link" href="/services" onClick={(e) => handleLink(e, "/services")}>Explore our services</a>
        </div>
      </div>
    </section>
  );
}

function HomePage({ navigate }) {
  const handleLink = useInternalLink(navigate);
  return (
    <PageFrame activePath="/" navigate={navigate} className="home-page">
      <HeroSlideshow />

      <section className="home-process" aria-label="How Royalt's Creation brings an event together">
        <div className="content-wrap home-process-inner">
          <div className="home-process-intro">
            <Eyebrow light>THE SHOWFLOW</Eyebrow>
            <h2>From the first spark<br /><em>to the final cue.</em></h2>
          </div>
          <div className="showflow-steps">
            {[
              ["Brief", "Understand the idea, audience and ambition."],
              ["Shape", "Bring the right creative and production pieces together."],
              ["Coordinate", "Align people, partners, timing and details."],
              ["Deliver", "Support the experience from setup to showtime."],
            ].map(([title, copy], index) => (
              <motion.article
                className="showflow-step"
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <span className="showflow-node" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <ServicePreview navigate={navigate} />

      <section className="home-about section-pad home-visual-story" id="about">
        <div className="content-wrap story-editorial">
          <div className="story-editorial-heading">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
            >
              <Eyebrow>ROYALT’S CREATION · BENGALURU, INDIA</Eyebrow>
              <h2>Different occasions.<br /><em>One unforgettable feeling.</em></h2>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.08 }}
            >
              From boardrooms to dance floors, campus celebrations to wedding days — we bring every moving part together to make the moment matter.
            </motion.p>
          </div>

          <motion.div
            className="story-editorial-grid"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <figure className="story-tile story-tile-corporate">
              <img
                src="/images/home/corporate-estic-2026.webp"
                alt="Speaker addressing a large audience at ESTIC 2026"
                loading="lazy"
              />
              <span className="story-tile-kicker">CORPORATE</span>
              <figcaption><strong>Ideas that move business forward.</strong><small>Conferences · launches · leadership meets</small></figcaption>
            </figure>
            <figure className="story-tile story-tile-dj">
              <img
                src="/images/home/live-event-red-guitar.webp"
                alt="Live musician performing with a guitar under dramatic red stage lighting"
                loading="lazy"
              />
              <span className="story-tile-kicker">LIVE EVENT</span>
              <figcaption><strong>Energy that fills the room.</strong><small>DJ nights · artists · live experiences</small></figcaption>
            </figure>
            <figure className="story-tile story-tile-campus">
              <img
                src="/images/home/campus-dj-rhea.webp"
                alt="DJ performing for a crowd at a live Indian campus-style event"
                loading="lazy"
              />
              <span className="story-tile-kicker">CAMPUS</span>
              <figcaption><strong>Big moments for young crowds.</strong><small>College fests · pro-nights · cultural events</small></figcaption>
            </figure>
            <figure className="story-tile story-tile-wedding">
              <img
                src="https://images.pexels.com/photos/36248926/pexels-photo-36248926/free-photo-of-elegant-indian-wedding-couple-celebration-at-night.jpeg?auto=compress&cs=tinysrgb&w=1100"
                alt="Indian bride and groom celebrating beneath wedding lights"
                loading="lazy"
              />
              <span className="story-tile-kicker">WEDDINGS</span>
              <figcaption><strong>Celebrations made personal.</strong><small>Weddings · receptions · special occasions</small></figcaption>
            </figure>
          </motion.div>

          <motion.div
            className="story-editorial-cta"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <div className="story-cta-mark"><img src={logo} alt="Royalt’s Creation logo" /></div>
            <div className="story-cta-copy">
              <Eyebrow light>BEHIND EVERY MOMENT</Eyebrow>
              <h3>There’s a team, a plan<br />and a story worth knowing.</h3>
              <p>Meet the people and the thinking behind Royalt’s Creation.</p>
            </div>
            <a className="button button-primary story-cta-button" href="/about" onClick={(e) => handleLink(e, "/about")}>Explore our story <span aria-hidden="true">↗</span></a>
          </motion.div>
        </div>
      </section>

      <section className="home-gallery section-pad" id="portfolio">
        <div className="content-wrap">
          <SectionTitle
            eyebrow="FEATURED VISUALS"
            title="Built for the" accent="moments people remember."
            copy="From packed dance floors and live performances to the teams and production behind each show, these are the moments that bring an event to life."
            light
          />
          <div className="home-gallery-grid">
            {galleryItems.map((item, index) => (
              <motion.a
                href="/our-works"
                onClick={(e) => handleLink(e, "/our-works")}
                className={`home-gallery-item ${item.shape || ""}`}
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.6, delay: index * 0.07 }}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <span><b>{item.title}</b><small>{item.note}</small></span>
                <i></i>
              </motion.a>
            ))}
          </div>
          <div className="section-end-link"><a className="text-link text-link-light" href="/our-works" onClick={(e) => handleLink(e, "/our-works")}>Explore the event gallery</a></div>
        </div>
      </section>

      <section className="why-section section-pad">
        <div className="content-wrap">
          <SectionTitle
            eyebrow="WHY WORK WITH US?"
            title="We turn ideas" accent="into experiences."
            copy="A good event needs more than a checklist. It needs joined-up thinking, the right people and careful coordination from the first conversation to the final cue."
            light
          />
          <div className="why-grid">
            {[
              ["Audience first", "We keep the people in the room at the centre of the experience — from the first impression to the final moment."],
              ["Connected capabilities", "Planning, production, talent, equipment and on-ground teams are considered as parts of one event."],
              ["Creative mindset", "We look for the details and ideas that give an event its own atmosphere, character and rhythm."],
              ["Reliable coordination", "Clear communication and organised execution help the moving parts work together."],
            ].map(([title, copy], index) => (
              <motion.article
                className="why-card"
                key={title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.07 }}
              >
                <span className="why-card-mark" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-contact-cta section-pad" id="contact">
        <div className="content-wrap home-contact-inner">
          <Eyebrow light>HAVE SOMETHING IN MIND?</Eyebrow>
          <h2>Let's create<br /><em>something unforgettable.</em></h2>
          <p>Have an event to plan, production to organise or an experience to bring to life? Let's start with the idea.</p>
          <a href="/work-together" className="button button-primary" onClick={(e) => handleLink(e, "/work-together")}>Let's work together</a>
        </div>
      </section>
    </PageFrame>
  );
}

function ServicesPage({ navigate }) {
  const handleLink = useInternalLink(navigate);
  return (
    <PageFrame activePath="/services" navigate={navigate} className="services-page">
      <section className="inner-hero services-inner-hero">
        <div className="content-wrap">
          <Eyebrow light>OUR SERVICES</Eyebrow>
          <div className="inner-hero-row">
            <h1>Our services, brought together.<br /><em>All in one place.</em></h1>
            <p>Multiple capabilities. One coordinated team. Built around your vision — from the first plan to the final cue.</p>
          </div>
          <div className="inner-hero-foot"><span>PLANNING · PRODUCTION · PEOPLE</span><span>BUILT AROUND YOUR EVENT</span></div>
        </div>
      </section>

      <section className="services-menu section-pad">
        <div className="content-wrap">
          <div className="services-intro-line"><p>Every event has its own brief. Bring us the big picture or a specific requirement — we'll work with you to connect the details.</p><span>SCROLL TO EXPLORE </span></div>
          <div className="services-grid services-round-grid">
            {services.map((service, index) => (
              <motion.article className="service-round-card" key={service.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.45, delay: (index % 3) * 0.05 }}>
                <div className="service-round-image"><img src={serviceImages[index]} alt={service.title} loading="lazy" /></div>
                <h2 id={service.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}>{service.title}</h2>
                <p className="service-round-description">{service.description}</p>
                <ul className="service-round-includes">{service.includes.map((item) => <li key={item}>{item}</li>)}</ul>
                <a className="service-enquire-link" href={`/work-together?service=${encodeURIComponent(service.title)}`} onClick={(e) => handleLink(e, `/work-together?service=${encodeURIComponent(service.title)}`)}>Enquire about this service</a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-process-section section-pad">
        <div className="content-wrap">
          <div className="services-process-heading">
            <Eyebrow light>FROM BRIEF TO EXPERIENCE</Eyebrow>
            <h2>One team. <em>Every detail.</em></h2>
            <p>A clear, connected approach keeps the creative vision, production and people moving together.</p>
          </div>
          <div className="services-process-grid">
            <article className="services-process-card">
              <div className="services-process-icon" aria-hidden="true">✳</div>
              <h3>Concept & planning</h3>
              <p>We understand the brief, shape the experience and map out the details that make the event work.</p>
              <span className="services-process-meta">VISION · STRATEGY · COORDINATION</span>
            </article>
            <article className="services-process-card">
              <div className="services-process-icon" aria-hidden="true">⌁</div>
              <h3>Creative & production</h3>
              <p>We bring together the right people, technical elements and production plan for the occasion.</p>
              <span className="services-process-meta">DESIGN · TALENT · TECHNICAL</span>
            </article>
            <article className="services-process-card">
              <div className="services-process-icon" aria-hidden="true">↗</div>
              <h3>Delivery & experience</h3>
              <p>Our teams coordinate on the ground, manage the moving parts and keep every moment on track.</p>
              <span className="services-process-meta">PEOPLE · EXECUTION · EXPERIENCE</span>
            </article>
          </div>
        </div>
      </section>
      <section className="services-cta-block">
        <div className="content-wrap services-cta-content">
          <Eyebrow light>HAVE A BRIEF? LET'S TALK.</Eyebrow>
          <h2>One idea. Many elements.<br /><em>Let's bring them together.</em></h2>
          <a href="/work-together" className="button button-primary" onClick={(e) => handleLink(e, "/work-together")}>Start a conversation</a>
        </div>
      </section>
    </PageFrame>
  );
}

function ProjectsPage({ navigate }) {
  const handleLink = useInternalLink(navigate);
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const videoManifest = [
    {"src": "/videos/works/corporate-01.mp4", "poster": "/videos/works/corporate-01.jpg", "category": "corporate", "title": "Conference & production moments"},
    {"src": "/videos/works/corporate-02.mp4", "poster": "/videos/works/corporate-02.jpg", "category": "production", "title": "Conference & production moments"},
    {"src": "/videos/works/corporate-03.mp4", "poster": "/videos/works/corporate-03.jpg", "category": "corporate", "title": "Corporate event atmosphere"},
    {"src": "/videos/works/live-01.mp4", "poster": "/videos/works/live-01.jpg", "category": "live", "title": "Live music performance"},
    {"src": "/videos/works/live-02.mp4", "poster": "/videos/works/live-02.jpg", "category": "live", "title": "Live music performance"},
    {"src": "/videos/works/live-03.mp4", "poster": "/videos/works/live-03.jpg", "category": "live", "title": "Live music performance"},
    {"src": "/videos/works/live-04.mp4", "poster": "/videos/works/live-04.jpg", "category": "festival", "title": "Live music performance"},
    {"src": "/videos/works/live-05.mp4", "poster": "/videos/works/live-05.jpg", "category": "live", "title": "Live music performance"},
    {"src": "/videos/works/live-06.mp4", "poster": "/videos/works/live-06.jpg", "category": "live", "title": "Live music performance"},
    {"src": "/videos/works/live-07.mp4", "poster": "/videos/works/live-07.jpg", "category": "live", "title": "Live music performance"},
    {"src": "/videos/works/dj-01.mp4", "poster": "/videos/works/dj-01.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-02.mp4", "poster": "/videos/works/dj-02.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-03.mp4", "poster": "/videos/works/dj-03.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-04.mp4", "poster": "/videos/works/dj-04.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-05.mp4", "poster": "/videos/works/dj-05.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-06.mp4", "poster": "/videos/works/dj-06.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-07.mp4", "poster": "/videos/works/dj-07.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-08.mp4", "poster": "/videos/works/dj-08.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-09.mp4", "poster": "/videos/works/dj-09.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-10.mp4", "poster": "/videos/works/dj-10.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-11.mp4", "poster": "/videos/works/dj-11.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-12.mp4", "poster": "/videos/works/dj-12.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-13.mp4", "poster": "/videos/works/dj-13.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-14.mp4", "poster": "/videos/works/dj-14.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-15.mp4", "poster": "/videos/works/dj-15.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-16.mp4", "poster": "/videos/works/dj-16.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-17.mp4", "poster": "/videos/works/dj-17.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-18.mp4", "poster": "/videos/works/dj-18.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/dj-19.mp4", "poster": "/videos/works/dj-19.jpg", "category": "dj", "title": "DJ & nightlife atmosphere"},
    {"src": "/videos/works/college-01.mp4", "poster": "/videos/works/college-01.jpg", "category": "college", "title": "College fest energy"},
    {"src": "/videos/works/games-01.mp4", "poster": "/videos/works/games-01.jpg", "category": "games", "title": "Interactive event game"},
    {"src": "/videos/works/games-02.mp4", "poster": "/videos/works/games-02.jpg", "category": "games", "title": "Interactive event game"},
    {"src": "/videos/works/games-03.mp4", "poster": "/videos/works/games-03.jpg", "category": "games", "title": "Interactive event game"},
    {"src": "/videos/works/games-04.mp4", "poster": "/videos/works/games-04.jpg", "category": "games", "title": "Interactive event game"},
    {"src": "/videos/works/games-05.mp4", "poster": "/videos/works/games-05.jpg", "category": "games", "title": "Interactive event game"},
    {"src": "/videos/works/games-06.mp4", "poster": "/videos/works/games-06.jpg", "category": "games", "title": "Interactive event game"},
    {"src": "/videos/works/games-07.mp4", "poster": "/videos/works/games-07.jpg", "category": "games", "title": "Interactive event game"},
    {"src": "/videos/works/games-08.mp4", "poster": "/videos/works/games-08.jpg", "category": "games", "title": "Interactive event game"},
  ];
  const categoryInfo = [
    { id: "all", label: "All experiences", intro: "A complete look at the events, performances and experiences in our collection." },
    { id: "corporate", label: "Corporate", intro: "Conferences, professional gatherings and business events, supported from room setup to show flow." },
    { id: "production", label: "Production", intro: "The technical side of live events: stage, sound, lighting and show operations." },
    { id: "live", label: "Live music", intro: "Live singers, musicians and performances that bring audiences together." },
    { id: "dj", label: "DJ & nightlife", intro: "High-energy DJ sets, nightlife experiences and crowd moments." },
    { id: "college", label: "College fests", intro: "Campus celebrations, student communities and festival energy." },
    { id: "festival", label: "Festivals", intro: "Cultural celebrations, public festivities and shared community moments." },
    { id: "games", label: "Games & engagement", intro: "Interactive game zones, team activities and guest engagement experiences." },
  ];
  const activeInfo = categoryInfo.find((item) => item.id === activeCategory) || categoryInfo[0];
  const visibleVideos = videoManifest.filter((video) => activeCategory === "all" || video.category === activeCategory);
  const categoryLabels = { corporate: "Corporate", production: "Production", live: "Live music", dj: "DJ & nightlife", college: "College fest", games: "Games & engagement", festival: "Festivals" };
  const videoTitles = {
    corporate: "Corporate gathering",
    production: "Event production in action",
    live: "Live music & performances",
    dj: "DJ & nightlife experience",
    college: "College fest atmosphere",
    games: "Interactive games & entertainment",
    festival: "Festival celebration",
  };
  const videosForDisplay = visibleVideos.map((video) => ({
    ...video,
    displayTitle: video.title || videoTitles[video.category] || "Event highlights",
  }));
  const workItems = [
    { title: "Broka Party", organisation: "Royalt’s Creation", venue: "Brew Factory, Bengaluru", type: "Nightlife & entertainment", role: "Event Organiser · Head of All Departments · Artist Manager", description: "A rooftop entertainment experience bringing together music, people and a high-energy atmosphere. The event involved coordinating multiple teams and keeping the experience moving from planning through execution.", details: [["Attendance", "Approximately 700 guests"], ["Artists", "2 DJs and 1 live singer"], ["Highlight", "Rooftop Bike Raving"]] },
    { title: "Selected Nightlife Experiences", organisation: "Magique", venue: "Magique, Bengaluru", type: "Nightlife & entertainment", role: "Party Creator · Event Organiser · Theme Designer · Marketing & Experience Curator", description: "A collection of nightlife concepts shaped around distinct themes, artist line-ups and audience experiences. Contributions included event curation, marketing and coordination.", events: ["Dev and Friends", "The Big Fat Takeover by Lost Soul", "Dakku Duo", "The Mayem", "Zaya Tribe", "Gulab Gang", "Areo Room 404", "Gabru Boys", "Rich Boys Exclusive by Lost Soul", "The Dark Affair"] },
    { title: "Wedding Experiences", organisation: "Abhinava Weddings", venue: "Multiple premium resorts across Bengaluru", type: "Weddings & celebrations", role: "Workforce Manager · Theme Designer · Live Games Production Lead", description: "Supported wedding celebrations through workforce planning, theme design, production coordination and interactive guest entertainment.", details: [["Projects", "Approximately 3–7 weddings"]] },
    { title: "Witfluence & Professional Events", organisation: "Abhinava Events", venue: "Radisson Blu / Four Seasons, Bengaluru", type: "Corporate & professional", role: "Workforce Manager · Theme Designer · Event & Production Coordinator", description: "Supported professional event delivery through workforce management, creative themes, production coordination and on-ground event operations." },
    { title: "International Bengaluru Film Festival", organisation: "Macware Technologies", venue: "Orion Mall, Bengaluru", type: "Festival & cultural event", role: "Website Content Management · Event Information Updates", description: "Supported festival website content and visitor-facing programme updates, helping keep event information organised and accessible." , details: [["Contribution", "Website content management and event information updates"]] },
    { title: "NCDP Medical Event", organisation: "NCDP", venue: "Ramaiah Medical Institution, Bengaluru", type: "Medical & conferences", role: "Logistics Coordinator · Doctor Hospitality Host", description: "Coordinated delegate logistics, guest reception and doctor hospitality for a multi-day professional medical gathering.", details: [["Duration", "2 days"], ["Attendance", "Approximately 800–1,000 delegates"]] },
    { title: "Corporate Inauguration", organisation: "KAS Silicons", venue: "Fiestaa Resort & Events Venue", type: "Corporate & professional", role: "Event Coordinator · Theme Designer · Production Coordinator · Workforce Manager · Artist & Anchor Manager", description: "A full-day corporate inauguration and resort celebration involving theme design, production, catering, artists, anchors, workforce and event-day coordination.", details: [["Event hours", "9:00 AM – 3:00 AM (next day)"]] },
    { title: "Private Events & Celebrations", organisation: "Independent projects & collaborations", venue: "Multiple venues", type: "Weddings & celebrations", role: "Event Organiser · Party Curator · Production Coordinator", description: "A range of private celebrations and event collaborations, supporting creative concepts, entertainment, production and event coordination.", details: [["Projects", "Approximately 8–10 events"]] },
    { title: "Kityko", organisation: "Event curation & marketing", venue: "Kityko, The Lalit Ashok, Bengaluru", type: "Nightlife & entertainment", role: "Marketing Manager · Event Curator", description: "Supported event marketing, audience engagement and experience coordination for nightlife events at Kityko." },
    { title: "Event & Operational Assignments", organisation: "Macware Technologies", venue: "Multiple assignments", type: "Festivals & conferences", role: "Technical Support · Workforce Manager · Backend Operations · Guest Relations · Floor Management", description: "Contributed to multiple event and operational assignments, including technical support, workforce management, backend operations, guest relations and floor management.", details: [["Assignments", "Approximately 10–15"], ["Featured project", "International Bengaluru Film Festival"]] },
  ];
  const collaborators = [
  {
    name: "Abhinava Events",
    logo: "https://abhinavaevents.com/wp-content/uploads/2026/03/AEPL.png",
    url: "https://abhinavaevents.com/",
    label: "Official website",
  },
  {
    name: "Bengaluru International Film Festival",
    logo: "/images/logos/biffes-logo.webp",
    url: "https://www.biffes.org/",
    label: "Official website",
    instagram: "https://www.instagram.com/biffesblr/",
  },
  {
    name: "Magique",
    logo: "/images/logos/magique-logo.png",
  },
  {
    name: "Kityko",
    logo: "/images/logos/kityko-logo.png",
  },
];
  return (
    <PageFrame activePath="/our-works" navigate={navigate} className="projects-page">
      <section className="inner-hero projects-inner-hero">
        <div className="content-wrap">
          <Eyebrow light>ROYALT’S CREATION · SELECTED WORK</Eyebrow>
          <div className="inner-hero-row">
            <h1>Our work.<br /><em>Our experiences.</em></h1>
            <p>From nightlife and weddings to festivals, medical conferences and corporate celebrations, explore the projects and event operations we have contributed to.</p>
          </div>
          <div className="inner-hero-foot"><span>OUR WORKS</span><span>EVENT FILMS · PROJECT STORIES</span></div>
        </div>
      </section>

      <section className="portfolio-film-section section-pad">
        <div className="content-wrap">
          <div className="portfolio-film-heading"><Eyebrow>MOMENTS FROM THE FLOOR</Eyebrow><h2>Real events.<br /><em>Real experiences.</em></h2><p>Explore moments from the events, performances and interactive experiences we help bring to life.</p></div>
          <div className="works-category-tabs" role="group" aria-label="Filter event videos">
            {categoryInfo.map((category) => <button key={category.id} type="button" className={activeCategory === category.id ? "works-category-tab active" : "works-category-tab"} aria-pressed={activeCategory === category.id} onClick={() => setActiveCategory(category.id)}>{category.label}</button>)}
          </div>
          {activeCategory === "corporate" && <div className="works-corporate-gallery" aria-label="Corporate event photography">
            <figure><img src="/images/works/corporate-networking.webp" alt="Corporate networking reception in a hotel ballroom" loading="lazy" /><figcaption>Corporate networking & gala gatherings</figcaption></figure>
            <figure><img src="/images/works/corporate-conference.webp" alt="Conference audience facing a professional event stage" loading="lazy" /><figcaption>Conferences & professional summits</figcaption></figure>
            <figure><img src="/images/works/corporate-banquet.webp" alt="Formal corporate banquet and guest reception" loading="lazy" /><figcaption>Formal receptions & celebrations</figcaption></figure>
          </div>}
          <div className="works-filter-intro"><span>{activeInfo.label}</span><p>{activeInfo.intro}</p></div>
          <div className="portfolio-film-grid works-video-grid">
            {videosForDisplay.map((video) => (
              <article className="portfolio-film-card works-video-card" key={video.src}>
                <div className="works-video-frame"><video controls playsInline preload="none" poster={video.poster}><source src={video.src} type="video/mp4" /></video></div>
                <div className="works-video-caption"><span className="works-video-category">{categoryLabels[video.category]}</span><h3>{video.displayTitle}</h3><p>Event footage · Royalt’s Creation portfolio</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-gallery-section section-pad">
        <div className="content-wrap">
          <SectionTitle eyebrow="PROJECT STORIES" title="The work behind" accent="the moments." copy="Beyond the highlight reel: a closer look at the events, responsibilities and teams behind each experience." />
          <div className="work-story-grid works-story-grid">
            {workItems.map((item) => (
              <motion.article className="work-story-card works-story-card" key={item.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.4 }}>
                <div className="work-story-copy">
                  <div className="works-story-meta"><span className="work-story-type">{item.type}</span><span className="works-story-client">{item.organisation}</span></div>
                  <h3>{item.title}</h3>
                  <p className="works-story-description">{item.description}</p>
                  <div className="works-story-card-footer">
                    <span className="works-story-location">{item.venue || "Event portfolio"}</span>
                    <button type="button" className="works-story-open" onClick={() => setSelectedProject(item)}>
                      <span>Explore project</span><span className="works-story-open-icon" aria-hidden="true">↗</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          {selectedProject && (
            <div className="works-project-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null); }}>
              <section className="works-project-dialog" role="dialog" aria-modal="true" aria-labelledby="works-project-dialog-title">
                <button type="button" className="works-project-close" aria-label="Close project details" onClick={() => setSelectedProject(null)}>×</button>
                <span className="works-project-dialog-kicker">PROJECT STORY · {selectedProject.type}</span>
                <h3 id="works-project-dialog-title">{selectedProject.title}</h3>
                <p className="works-project-dialog-description">{selectedProject.description}</p>
                <div className="works-project-dialog-grid">
                  <div><span>CLIENT / PARTNER</span><strong>{selectedProject.organisation}</strong></div>
                  {selectedProject.venue && <div><span>LOCATION</span><strong>{selectedProject.venue}</strong></div>}
                  <div className="works-project-dialog-contribution"><span>ROYALT’S CREATION CONTRIBUTION</span><strong>{selectedProject.role}</strong></div>
                </div>
                {selectedProject.details && <div className="works-project-dialog-facts">{selectedProject.details.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>}
                {selectedProject.events && <div className="works-project-dialog-events"><span>SELECTED EVENT CONCEPTS</span><div>{selectedProject.events.map((event) => <span key={event}>{event}</span>)}</div></div>}
              </section>
            </div>
          )}
        </div>
      </section>

      <section className="client-note-section client-partners-section">
        <div className="content-wrap">
          <div className="client-note-inner"><div><Eyebrow light>EVENTS & COLLABORATIONS</Eyebrow><h2>Good work is built<br /><em>with good people.</em></h2></div><div><p>Every event is made possible by the people, teams and organisations who bring the experience together.</p><a href="/work-together" className="text-link text-link-light" onClick={(e) => handleLink(e, "/work-together")}>Start a project with us</a></div></div>
          <div className="verified-logo-grid">
            {collaborators.map((item) => { const content = <><img src={item.logo} alt={`${item.name} logo`} loading="lazy" /><span>{item.name}</span></>; return <div className="verified-logo-wrap" key={item.name}>{item.url ? <a className="verified-logo-card" href={item.url} target="_blank" rel="noreferrer">{content}</a> : <div className="verified-logo-card">{content}</div>}{item.instagram && <a className="partner-instagram-link" href={item.instagram} target="_blank" rel="noreferrer">Instagram profile</a>}</div>; })}
          </div>
        </div>
      </section>
    </PageFrame>
  );
}

function AboutPage({ navigate }) {
  const handleLink = useInternalLink(navigate);
  return (
    <PageFrame activePath="/about" navigate={navigate} className="about-page">
      <section className="inner-hero about-inner-hero"><div className="content-wrap"><Eyebrow light>ROYALT’S CREATION — OUR STORY</Eyebrow><div className="inner-hero-row"><h1>Every Great Experience<br /><em>Has a Story.</em></h1><p>Ours began with a vision to create something beyond ordinary events.</p></div><div className="inner-hero-foot"><span>ROYALT’S CREATION</span><span>BENGALURU · INDIA</span></div></div></section>
      <section className="story-text-section section-pad"><div className="content-wrap story-text-wrap">
        <article className="story-copy-block story-lead-block"><Eyebrow>OUR STORY</Eyebrow><h2>Every Great Experience Has a Story.</h2><p>Ours began with a vision to create something beyond ordinary events.</p><p>Royalt’s Creation is an event management, production and experience-curation company built around one simple belief: events should be more than just gatherings; they should become experiences worth remembering.</p><p>We bring together creativity, strategic planning, entertainment and professional execution to transform ideas into extraordinary experiences. From intimate celebrations to large-scale productions, our focus remains on creating events with a distinct identity and lasting impact.</p></article>
        <article className="story-copy-block"><Eyebrow>THE BEGINNING</Eyebrow><h2>A Vision That Became a Journey.</h2><p>The journey of Royalt’s Creation began with a passion for entertainment, creativity and bringing people together.</p><p>What started as an interest in creating unique experiences gradually evolved into hands-on involvement across nightlife, themed parties, artist management, event production, marketing and large-scale event operations.</p><p>Every project brought new challenges, valuable lessons and opportunities to think differently. From conceptualising event themes to coordinating artists, production teams and on-ground operations, these experiences laid the foundation for what Royalt’s Creation represents today.</p><p>Today, that journey continues with a bigger vision, a stronger creative approach and an ambition to create experiences that stand apart.</p></article>
        <article className="story-copy-block story-founder-block"><Eyebrow>THE FOUNDER</Eyebrow><h2>The Vision Behind the Brand.</h2><h3>ANKITH SINGH</h3><p><strong>Founder &amp; CEO, Royalt’s Creation</strong></p><p>Behind Royalt’s Creation is Ankith Singh, a founder driven by ambition, creativity and a passion for the events and entertainment industry.</p><p>His journey has been shaped by practical industry experience, from organising events and curating nightlife experiences to managing artists, designing themes, coordinating production and overseeing complete event operations.</p><p>With a hands-on approach and an eye for detail, Ankith believes that successful events are built through a combination of creative thinking, strong teamwork, thoughtful planning and flawless execution.</p><p>His vision is to establish Royalt’s Creation as a recognised name in the event and entertainment industry, creating opportunities, building meaningful collaborations and delivering experiences that leave a lasting impression.</p></article>
        <article className="story-copy-block"><Eyebrow>WHAT DEFINES US</Eyebrow><h2>More Than What We Do. It’s How We Do It.</h2><p>Every event has its own identity, purpose and audience. Our approach is to understand the vision, bring the right elements together and deliver an experience that feels complete.</p><h3>Creativity</h3><p>We believe every memorable event begins with an original idea. We focus on concepts, themes and creative direction that give every experience its own identity.</p><h3>Planning</h3><p>Strong execution starts with thoughtful planning. From coordination and logistics to artists and operations, every detail matters.</p><h3>Production</h3><p>We bring concepts to life through event production, technical coordination, entertainment, staging and the right creative elements.</p><h3>Execution</h3><p>An idea becomes an experience through execution. Our focus is on teamwork, coordination and attention to detail at every stage of an event.</p></article>
        <article className="story-copy-block"><Eyebrow>OUR PHILOSOPHY</Eyebrow><h2>We Don’t Just Create Events. We Create Experiences That Stay.</h2><p>At Royalt’s Creation, we see every event as an opportunity to create something meaningful.</p><p>We believe in pushing creative boundaries, embracing new ideas, building strong partnerships and continuously raising the standards of what an event can be.</p><p>Our journey is still evolving, our vision continues to grow, and our commitment remains the same: to turn possibilities into experiences that people remember long after the event ends.</p><h3 className="story-manifesto">BEYOND EVENTS. BEYOND EXPECTATIONS. BEYOND ORDINARY.</h3><p><strong>ROYALT’S CREATION</strong></p><p>We Conceptualise. We Curate. We Produce. We Execute.</p></article>
      </div></section>
    </PageFrame>
  );
}

function WorkTogetherPage({ navigate }) {
  const [eventType, setEventType] = useState(() => new URLSearchParams(window.location.search).get("service") || "College festival or live experience");
  const [submitState, setSubmitState] = useState("idle");
  const [submitMessage, setSubmitMessage] = useState("");
  const handleSubmit = async (event) => {
    event.preventDefault();
    const formEl = event.currentTarget;
    if (!formEl.reportValidity()) return;
    const form = new FormData(formEl);
    if (form.get("website")) return;
    const phone = String(form.get("phone") || "").trim();
    if (phone && !/^(?:\+91[\s-]?)?[6-9]\d{9}$/.test(phone.replace(/[\s-]/g, ""))) {
      setSubmitState("error"); setSubmitMessage("Please enter a valid Indian mobile number."); return;
    }
    const payload = Object.fromEntries(form.entries());
    payload.eventType = eventType;
    setSubmitState("loading"); setSubmitMessage("Sending your enquiry…");
    try {
      const result = await submitEnquiry(payload);
      if (result.configured) {
        setSubmitState("success"); setSubmitMessage("Thank you. Your enquiry has been sent. Our team will get back to you.");
        formEl.reset();
      } else {
        const fields = [`Name: ${payload.name}`, `Email: ${payload.email}`, `Phone: ${payload.phone || "Not provided"}`, `Event type: ${eventType}`, `Tentative date: ${payload.date || "Not decided"}`, `Location: ${payload.location || "Not provided"}`, "", "Event brief:", payload.brief];
        const message = encodeURIComponent(fields.join("\n"));
        const whatsappUrl = `https://wa.me/${site.officialPhoneE164.replace("+", "")}?text=${message}`;
        setSubmitState("fallback"); setSubmitMessage("Your details are ready. Continue in WhatsApp to send your enquiry, or email us directly.");
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      }
    } catch (error) {
      setSubmitState("error"); setSubmitMessage(error.message || "We could not send your enquiry. Your details are still here; please try again or use WhatsApp.");
    }
  };
  return (
    <PageFrame activePath="/work-together" navigate={navigate} className="work-page">
      <section className="inner-hero work-inner-hero"><div className="content-wrap"><Eyebrow light>START A CONVERSATION</Eyebrow><div className="inner-hero-row"><h1>Have an idea?<br /><em>Let's build the<br />experience.</em></h1><p>Tell us what you're planning. A few details will help us understand the brief and the kind of support you're looking for.</p></div><div className="inner-hero-foot"><span>EVENTS · PRODUCTION · PARTNERSHIPS</span><span>WE'D LOVE TO HEAR FROM YOU</span></div></div></section>
      <section className="enquiry-section section-pad"><div className="content-wrap enquiry-layout">
        <div className="enquiry-aside"><Eyebrow>YOUR BRIEF</Eyebrow><h2>Let's start with<br /><em>the big picture.</em></h2><p>Share what you know so far. It's okay if some details are still taking shape.</p><div className="enquiry-contact"><span>Prefer a direct conversation?</span><a href="https://wa.me/918618937543" target="_blank" rel="noreferrer">WhatsApp our team </a><a href="mailto:info@royaltscreation.com">info@royaltscreation.com</a></div></div>
        <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
          <div className="form-honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex="-1" autoComplete="off" /></label></div>
          <div className="form-heading"><p>Tell us a little about your event</p></div>
          <div className="form-grid">
            <label>Your name *<input name="name" type="text" placeholder="Name" autoComplete="name" required /></label>
            <label>Email address *<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label>
            <label>Phone number<input name="phone" type="tel" placeholder="+91" autoComplete="tel" /></label>
            <label>Type of event<select value={eventType} onChange={(event) => setEventType(event.target.value)}><option>College festival or live experience</option><option>Corporate event</option><option>Brand experience</option><option>Party or celebration</option><option>Artist or talent requirement</option><option>Production support</option>{services.map((service) => <option key={service.number}>{service.title}</option>)}<option>Other / not sure yet</option></select></label>
            <label>Tentative event date<input name="date" type="date" min={new Date().toISOString().slice(0,10)} /></label>
            <label>Event location<input name="location" type="text" placeholder="City or venue" /></label>
            <label className="form-full">Tell us about your idea *<textarea name="brief" rows="5" placeholder="What are you planning? Approximate audience, event requirements, what support you need..." required /></label>
          </div>
          <div className="form-submit-row"><p>Your brief opens in WhatsApp so you can review it and press Send. Prefer email? <a href="mailto:info@royaltscreation.com">info@royaltscreation.com</a>.</p><div className="form-actions"><button type="submit" className="button button-primary" disabled={submitState === "loading"}>{submitState === "loading" ? "Sending…" : "Send enquiry"}</button><a className="button button-secondary" href={`https://wa.me/${site.officialPhoneE164.replace("+", "")}`} target="_blank" rel="noopener noreferrer">Continue on WhatsApp</a></div><p className="form-status" role={submitState === "error" ? "alert" : "status"}>{submitMessage}</p></div>
        </form>
      </div></section>
    </PageFrame>
  );
}

function ContactPage({ navigate }) {
  const handleLink = useInternalLink(navigate);
  return (
    <PageFrame activePath="/contact" navigate={navigate} className="contact-page">
      <section className="inner-hero contact-inner-hero"><div className="content-wrap"><Eyebrow light>CONTACT & INFORMATION</Eyebrow><div className="inner-hero-row"><h1>Let's make<br /><em>something happen.</em></h1><p>For event enquiries, production requirements, collaborations or general questions, reach out to the Royalt's Creation team.</p></div><div className="inner-hero-foot"><span>WE'RE BASED IN BENGALURU</span><span>CONNECT WITH OUR TEAM</span></div></div></section>
      <section className="contact-details-section section-pad"><div className="content-wrap"><SectionTitle eyebrow="LET’S CONNECT" title="Your next experience" accent="starts with a conversation." copy="Tell us what you have in mind. Call, message or email our team directly, or share your event brief through the enquiry form." /><div className="contact-primary-actions"><div className="contact-action-main"><span>CONTACT OUR TEAM</span><strong className="contact-stacked-details"><span>+91 86189 37543</span><span>+91 80922 62811</span><span>GSTIN: 29QBXPS9514M2ZX</span></strong></div><a href="/work-together" onClick={(e)=>handleLink(e,"/work-together")} className="contact-action-secondary"><span>PLAN AN EVENT</span><strong>Send an enquiry</strong></a></div><div className="contact-card-grid contact-card-grid-wide">
        <a className="contact-info-card" href="mailto:info@royaltscreation.com"><span className="contact-card-index">EMAIL</span><h3>Royalt’s Creation</h3><strong>info@royaltscreation.com</strong></a>
        <div className="contact-info-card"><span className="contact-card-index">PHONE</span><h3>Contact numbers</h3><strong className="contact-stacked-details"><span>+91 86189 37543</span><span>+91 80922 62811</span><span>GSTIN: 29QBXPS9514M2ZX</span></strong></div>
        <a className="contact-info-card" href="https://www.instagram.com/royalts.experiences/" target="_blank" rel="noreferrer"><span className="contact-card-index">INSTAGRAM</span><h3>Follow along</h3><strong>@royalts.experiences</strong></a>
      </div></div></section>
      <section className="business-info-section section-pad"><div className="content-wrap business-info-layout"><div><Eyebrow light>BUSINESS INFORMATION</Eyebrow><h2>Rooted in Bengaluru.<br /><em>Ready to create anywhere.</em></h2></div><div className="business-info-list"><div><span>BUSINESS NAME</span><strong>Royalt's Creation</strong></div><div><span>ESTABLISHED</span><strong>2023</strong></div><div><span>BASE</span><strong>Bengaluru, Karnataka, India</strong></div><div><span>OFFICIAL EMAIL</span><strong>info@royaltscreation.com</strong></div><div><span>CONTACT NUMBERS</span><strong className="contact-stacked-details"><span>+91 86189 37543</span><span>+91 80922 62811</span></strong></div><div><span>GSTIN</span><strong>29QBXPS9514M2ZX</strong></div></div></div></section>
      <section className="contact-final-cta"><div className="content-wrap"><Eyebrow light>LET’S MAKE IT HAPPEN</Eyebrow><h2>Planning something<br /><em>worth bringing to life?</em></h2><p>Share your idea, date and requirements. We’ll take it from there.</p><a href="/work-together" className="button button-primary" onClick={(e) => handleLink(e, "/work-together")}>Start your event enquiry</a></div></section>
    </PageFrame>
  );
}

function App() {
  const [showIntro, setShowIntro] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !sessionStorage.getItem("royalts-intro-seen"));
  const [path, setPath] = useState(() => cleanPath(window.location.pathname));
  useEffect(() => { if (window.location.pathname === "/projects" || window.location.pathname === "/projects/") window.history.replaceState({}, "", "/our-works"); }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => { setShowIntro(false); sessionStorage.setItem("royalts-intro-seen", "1"); }, 2500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onPopState = () => setPath(cleanPath(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = (to) => {
    // Keep query parameters (for example ?service=...) in the URL while
    // resolving the React page from the pathname only.
    const target = new URL(to, window.location.origin);
    const nextPath = cleanPath(target.pathname || "/");
    const nextUrl = `${nextPath}${target.search}${target.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentUrl !== nextUrl) {
      window.history.pushState({}, "", nextUrl);
    }
    setPath(nextPath);
    const hash = target.hash.slice(1);
    if (hash) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" }));
      });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  useEffect(() => {
    if (!showIntro) window.scrollTo({ top: 0, behavior: "auto" });
  }, [path, showIntro]);

  const currentPath = pageNames[path] ? path : "__not-found";

  useEffect(() => {
    const title = `${pageNames[currentPath] || "Page not found"} | Royalt's Creation`;
    const description = pageDescriptions[currentPath] || "The requested page could not be found.";
    document.title = title;

    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('link[rel="canonical"]')?.setAttribute(
      "href",
      `https://royaltscreation.com${currentPath === "/" ? "/" : currentPath}`,
    );
  }, [currentPath]);

  const pages = {
    "/": <HomePage navigate={navigate} />,
    "/services": <ServicesPage navigate={navigate} />,
    "/our-works": <ProjectsPage navigate={navigate} />,
    "/about": <AboutPage navigate={navigate} />,
    "/work-together": <WorkTogetherPage navigate={navigate} />,
    "/contact": <ContactPage navigate={navigate} />,
    "__not-found": <PageFrame activePath="" navigate={navigate}><section className="inner-hero"><div className="content-wrap"><h1>Page not found.</h1><p>The page you’re looking for may have moved.</p><a className="button button-primary" href="/" onClick={(e)=>{e.preventDefault();navigate("/");}}>Return home</a></div></section></PageFrame>,
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {showIntro ? <Intro key="intro" /> : <div key={currentPath} className="route-stage">{pages[currentPath]}</div>}
      </AnimatePresence>
      {!showIntro && <div className="quick-contact-rail" aria-label="Quick contact links"><a href="https://wa.me/918618937543" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.1 1.6 5.9L.2 24l6.5-1.7a11.8 11.8 0 0 0 5.4 1.3h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.1-1.2-6-3.5-8.3ZM12.2 21.6a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.9 1 1-3.8-.3-.4a9.8 9.8 0 1 1 8.6 4.8Zm5.4-7.3c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.7l.5-.5c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4c.2.2 2.4 3.7 5.8 5.1.8.4 1.4.6 1.9.7.8.3 1.5.2 2 .1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z"/></svg></a><a href="https://www.instagram.com/royalts.experiences/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2.2A2.8 2.8 0 0 0 4.2 7v10A2.8 2.8 0 0 0 7 19.8h10a2.8 2.8 0 0 0 2.8-2.8V7A2.8 2.8 0 0 0 17 4.2H7Zm5 2.3a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm0 2.2a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6Zm5.7-3.1a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Z"/></svg></a><a href="mailto:info@royaltscreation.com" aria-label="Email Royalt’s Creation" title="Email"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 4h18a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm9 8.2L20.5 6h-17L12 12.2ZM3 18h18V8.5l-9 6.2-9-6.2V18Z"/></svg></a></div>}
    </MotionConfig>
  );
}

export default App;
