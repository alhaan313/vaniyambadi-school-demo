import EnquiryForm from "../components/enquiry-form";

/* ===============================
   SVG ICON COMPONENTS
   =============================== */
function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function IconArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function IconBook() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

function IconShield() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function IconUsers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IconMessage() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function IconStar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function IconTrophy() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function IconDocument() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

/* ===============================
   DATA
   =============================== */
const navigation = [
  { href: "#about", label: "About" },
  { href: "#academics", label: "Academics" },
  { href: "#campus", label: "Campus" },
  { href: "#student-life", label: "Student Life" },
  { href: "#events", label: "Events" },
  { href: "#contact", label: "Contact" },
];

const trustSignals = [
  {
    icon: <IconBook />,
    title: "CBSE-Aligned Academics",
    body: "Structured curriculum with clear progression from foundational years through board preparation.",
  },
  {
    icon: <IconShield />,
    title: "Safe Campus Systems",
    body: "Child-first supervision, hygiene protocols, and transport discipline built into daily operations.",
  },
  {
    icon: <IconUsers />,
    title: "Experienced Faculty",
    body: "Qualified educators focused on concept clarity, individual attention, and measurable outcomes.",
  },
  {
    icon: <IconMessage />,
    title: "Parent-First Communication",
    body: "Clear follow-ups, timely notices, and consistent admissions support throughout the journey.",
  },
];

const stats = [
  { value: "18:1", label: "Student-Teacher Ratio" },
  { value: "6+", label: "Labs & Innovation Spaces" },
  { value: "50+", label: "Annual Student Experiences" },
  { value: "98%", label: "Board Pass Benchmark" },
];

const programs = [
  {
    title: "Early Years",
    range: "Nursery — KG",
    body: "Warm, secure, activity-driven learning focused on curiosity, language development, and building confidence.",
  },
  {
    title: "Primary School",
    range: "Grades 1 — 5",
    body: "Strong foundations in literacy, numeracy, healthy habits, and guided exploration across subjects.",
  },
  {
    title: "Middle School",
    range: "Grades 6 — 8",
    body: "Concept building, independent thinking, project-based learning, and broader co-curricular exposure.",
  },
  {
    title: "Senior School",
    range: "Grades 9 — 12",
    body: "Board-focused rigour with mentoring, discipline, and readiness for higher academic aspirations.",
  },
];

const campusCards = [
  {
    title: "Sports Ground & Outdoor Facilities",
    description: "World-class sports infrastructure for holistic student development",
    featured: true,
  },
  {
    title: "Modern School Building",
    description: "Contemporary architecture designed for learning",
  },
  {
    title: "Interactive Classrooms",
    description: "Smart, equipped spaces for engaged learning",
  },
  {
    title: "Well-Stocked Library",
    description: "A quiet sanctuary for reading and research",
  },
  {
    title: "Science & Computer Labs",
    description: "Hands-on understanding through practical sessions",
  },
];

const whyChoose = [
  {
    title: "Academic rigour with individual care",
    body: "Structured board preparation without losing sight of each student's unique learning needs.",
  },
  {
    title: "Transparent safety & processes",
    body: "Clearly defined campus safety protocols and openly communicated school procedures.",
  },
  {
    title: "Balanced holistic growth",
    body: "Equal emphasis on sports, arts, communication, and character development alongside academics.",
  },
  {
    title: "Professional admissions support",
    body: "A structured, responsive admissions journey built for parent convenience and clarity.",
  },
];

const studentLife = [
  {
    icon: <IconStar />,
    title: "Leadership & Innovation Clubs",
    body: "Student-led clubs that build confidence, creativity, and real-world problem-solving skills.",
  },
  {
    icon: <IconTrophy />,
    title: "Sports & Wellness Culture",
    body: "A routine of physical activity and competitive sports that builds discipline and teamwork.",
  },
  {
    icon: <IconCalendar />,
    title: "Annual Events & Celebrations",
    body: "Cultural festivals, inter-school competitions, and community events that showcase school spirit.",
  },
  {
    icon: <IconStar />,
    title: "Recognition & Achievement",
    body: "Regular acknowledgement of student excellence across academics, arts, and character milestones.",
  },
];

const testimonials = [
  {
    quote: "The difference for us was clarity. We understood the school's approach, safety systems, and academic intent from day one.",
    name: "Kavitha M.",
    role: "Parent of Grade 4 Student",
    initials: "KM",
  },
  {
    quote: "The school feels structured and warm at the same time. Communication has been consistent, and our child feels truly seen.",
    name: "Rajesh P.",
    role: "Parent of Grade 7 Student",
    initials: "RP",
  },
  {
    quote: "Teachers push us to do well, but there is room for activities, competitions, and confidence-building too.",
    name: "Aaradhya S.",
    role: "Student, Middle School",
    initials: "AS",
  },
];

const events = [
  {
    month: "APR",
    date: "18",
    title: "Admissions Open House",
    body: "Campus walkthrough, leadership interaction, and grade-wise admissions counselling for new families.",
  },
  {
    month: "MAY",
    date: "03",
    title: "Parent Orientation Session",
    body: "Academic systems, communication channels, and school process overview for incoming families.",
  },
  {
    month: "JUN",
    date: "14",
    title: "Student Clubs Showcase",
    body: "An immersive preview of sports, clubs, and co-curricular pathways across school stages.",
  },
];

const complianceLinks = [
  "Mandatory Public Disclosure",
  "Affiliation & Recognition Documents",
  "Safety, Water & Sanitation Certificates",
  "Fee Structure & Academic Calendar",
];

const footerGroups = [
  {
    title: "School",
    links: ["About Us", "Academics", "Campus Tour", "Student Life"],
  },
  {
    title: "Admissions",
    links: ["Process Overview", "Eligibility Criteria", "Schedule a Visit", "Submit Enquiry"],
  },
  {
    title: "Compliance",
    links: ["CBSE Disclosure", "Faculty Details", "Board Results", "Policies"],
  },
];

/* ===============================
   COMPONENTS
   =============================== */
function SectionEyebrow({ children }) {
  return <p className="section-eyebrow">{children}</p>;
}

function SectionHeading({ title, body, center = false }) {
  return (
    <div className={`section-heading ${center ? "section-heading-center" : ""}`}>
      <h2>{title}</h2>
      {body && <p>{body}</p>}
    </div>
  );
}

/* ===============================
   MAIN PAGE
   =============================== */
export default function HomePage() {
  return (
    <main className="page-shell">
      {/* FLOATING CTA - Mobile only */}
      <div className="floating-cta" aria-label="Quick contact actions">
        <a href="tel:+910000000000">
          <IconPhone /> Call
        </a>
        <a href="#admissions">Enquire</a>
        <a href="#contact">Visit</a>
      </div>

      {/* HEADER */}
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top">
            <span className="brand-icon" aria-hidden="true">S</span>
            <span className="brand-text">
              <span className="brand-name">Your School Name</span>
              <span className="brand-tag">CBSE Affiliated</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a className="btn btn-secondary btn-sm" href="#contact">
              Book a Visit
            </a>
            <a className="btn btn-primary btn-sm" href="#admissions">
              Enquire Now
            </a>
          </div>

          <details className="mobile-menu">
            <summary aria-label="Open navigation menu">
              <div className="mobile-toggle">
                <span />
                <span />
                <span />
              </div>
            </summary>
            <div className="mobile-menu-panel">
              {navigation.map((item) => (
                <a key={item.label} href={item.href}>
                  {item.label}
                </a>
              ))}
              <a className="btn btn-primary btn-block" href="#admissions">
                Enquire Now
              </a>
            </div>
          </details>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="top">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <span className="hero-badge">
                <IconStar /> Admissions Open 2026–27
              </span>

              <h1>
                Where <span className="text-gold">strong academics</span> meet
                future-ready schooling.
              </h1>

              <p className="hero-intro">
                A premium CBSE learning environment built around discipline,
                clarity, child development, and a parent experience that feels
                transparent from the very first enquiry.
              </p>

              <div className="hero-actions">
                <a className="btn btn-gold" href="#admissions">
                  Start Your Enquiry
                </a>
                <a className="btn btn-secondary" href="#contact">
                  Schedule a Visit
                </a>
              </div>

              <div className="hero-chips">
                <span className="hero-chip">
                  <IconCheck /> CBSE Aligned
                </span>
                <span className="hero-chip">
                  <IconCheck /> Safe Campus
                </span>
                <span className="hero-chip">
                  <IconCheck /> Expert Faculty
                </span>
                <span className="hero-chip">
                  <IconCheck /> Parent-First
                </span>
              </div>
            </div>

            <div className="hero-gallery">
              <div className="hero-img-wrapper">
                <img
                  src="/images/hero-campus.png"
                  alt="School campus and sports ground"
                  width="800"
                  height="450"
                  loading="eager"
                />
                <div className="hero-img-overlay">
                  <p>Our vibrant campus life</p>
                </div>
              </div>
              <div className="hero-img-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=450&fit=crop&q=80"
                  alt="Students learning in classroom"
                  width="400"
                  height="300"
                  loading="eager"
                />
              </div>
              <div className="hero-img-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=450&fit=crop&q=80"
                  alt="Students collaborating on projects"
                  width="400"
                  height="300"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="stats-bar" aria-label="School statistics">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat) => (
              <div className="stat-item" key={stat.label}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST SIGNALS */}
      <section className="section trust-section" id="about">
        <div className="container">
          <SectionEyebrow>Why Parents Trust Us</SectionEyebrow>
          <SectionHeading
            title="Built on values that parents can verify."
            body="Every system in our school is designed to earn trust through transparency, not just marketing language."
          />
          <div className="trust-grid">
            {trustSignals.map((item) => (
              <article className="trust-card" key={item.title}>
                <div className="trust-card-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS / ACADEMICS */}
      <section className="section" id="academics">
        <div className="container">
          <SectionEyebrow>Academic Programs</SectionEyebrow>
          <SectionHeading
            title="Every stage has a clear academic promise."
            body="From early childhood to board preparation — structured, age-appropriate learning at every level."
          />
          <div className="programs-grid">
            {programs.map((program) => (
              <article className="program-card" key={program.title}>
                <span className="program-range">{program.range}</span>
                <h3>{program.title}</h3>
                <p>{program.body}</p>
                <a className="program-link" href="#admissions">
                  Explore Admissions <IconArrowRight />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CAMPUS - Image Gallery */}
      <section className="campus-section" id="campus">
        <div className="container">
          <SectionEyebrow>Our Campus</SectionEyebrow>
          <SectionHeading
            title="Spaces designed for inspiration."
            body="Modern infrastructure that supports academic excellence, creative exploration, and physical development."
          />
          <div className="campus-grid">
            <div className="campus-card featured">
              <img
                src="/images/hero-campus.png"
                alt="School sports ground and main building"
                width="1200"
                height="500"
                loading="lazy"
              />
              <div className="campus-card-overlay">
                <h3>{campusCards[0].title}</h3>
                <p>{campusCards[0].description}</p>
              </div>
            </div>
            <div className="campus-card">
              <img
                src="https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop&q=80"
                alt="Modern school building exterior"
                width="600"
                height="400"
                loading="lazy"
              />
              <div className="campus-card-overlay">
                <h3>{campusCards[1].title}</h3>
                <p>{campusCards[1].description}</p>
              </div>
            </div>
            <div className="campus-card">
              <img
                src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop&q=80"
                alt="Interactive classroom"
                width="600"
                height="400"
                loading="lazy"
              />
              <div className="campus-card-overlay">
                <h3>{campusCards[2].title}</h3>
                <p>{campusCards[2].description}</p>
              </div>
            </div>
            <div className="campus-card">
              <img
                src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop&q=80"
                alt="School library"
                width="600"
                height="400"
                loading="lazy"
              />
              <div className="campus-card-overlay">
                <h3>{campusCards[3].title}</h3>
                <p>{campusCards[3].description}</p>
              </div>
            </div>
            <div className="campus-card">
              <img
                src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop&q=80"
                alt="Science laboratory"
                width="600"
                height="400"
                loading="lazy"
              />
              <div className="campus-card-overlay">
                <h3>{campusCards[4].title}</h3>
                <p>{campusCards[4].description}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section why-section">
        <div className="container">
          <div className="why-grid">
            <div>
              <SectionEyebrow>Why Choose Us</SectionEyebrow>
              <SectionHeading
                title="Designed for trust, not brochure noise."
                body="Clear academics, visible safety, strong communication, and enough warmth to feel human."
              />
              <div className="why-list">
                {whyChoose.map((item, index) => (
                  <div className="why-item" key={item.title}>
                    <span className="why-item-number">{index + 1}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="why-image">
              <img
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop&q=80"
                alt="Happy students collaborating in school"
                width="800"
                height="600"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STUDENT LIFE */}
      <section className="section" id="student-life">
        <div className="container">
          <SectionEyebrow>Student Life</SectionEyebrow>
          <SectionHeading
            center
            title="A school that feels alive, not just compliant."
            body="Beyond academics — clubs, sports, events, and recognition that build confident, well-rounded individuals."
          />
          <div className="life-grid">
            {studentLife.map((item) => (
              <article className="life-card" key={item.title}>
                <div className="life-card-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testimonials-section">
        <div className="container">
          <SectionEyebrow>Parent & Student Voices</SectionEyebrow>
          <SectionHeading
            title="Trust grows when the message sounds specific."
            body="Real experiences from families who chose a school that communicates with clarity."
          />
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <blockquote className="testimonial-card" key={item.name}>
                <div className="testimonial-quote">
                  <p>{item.quote}</p>
                </div>
                <div className="testimonial-author">
                  <span className="testimonial-avatar">{item.initials}</span>
                  <div>
                    <p className="testimonial-name">{item.name}</p>
                    <p className="testimonial-role">{item.role}</p>
                  </div>
                </div>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="section" id="events">
        <div className="container">
          <SectionEyebrow>Upcoming Events</SectionEyebrow>
          <SectionHeading
            title="A well-run school stays visibly active."
            body="Key dates for prospective families to engage, explore, and experience the school in action."
          />
          <div className="event-grid">
            {events.map((event) => (
              <article className="event-card" key={event.title}>
                <div className="event-date">
                  <span className="event-month">{event.month}</span>
                  <span className="event-day">{event.date}</span>
                </div>
                <div className="event-info">
                  <h3>{event.title}</h3>
                  <p>{event.body}</p>
                  <a className="event-link" href="#contact">
                    Reserve a Slot →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="section leadership-section">
        <div className="container">
          <div className="leadership-panel">
            <div className="leadership-mark" aria-hidden="true">S</div>
            <div className="leadership-content">
              <SectionEyebrow>From the Principal</SectionEyebrow>
              <h2>
                Parents should leave this page with institutional confidence.
              </h2>
              <p>
                Our commitment is to provide an environment where every child
                receives the academic rigour, personal attention, and character
                formation they need to thrive. We believe in transparent processes,
                qualified leadership, and a partnership with parents that extends
                beyond the classroom.
              </p>
              <p className="leadership-signature">
                — Principal&apos;s Desk, Your School Name
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COMPLIANCE */}
      <section className="section compliance-section" id="compliance">
        <div className="container">
          <SectionEyebrow>CBSE Transparency</SectionEyebrow>
          <SectionHeading
            title="Compliance documents, openly accessible."
            body="We believe mandatory disclosures should support trust, not sit hidden."
          />
          <div className="compliance-card">
            <div>
              <h3>Mandatory Public Disclosure</h3>
              <p>
                Affiliation certificates, safety documentation, staff details,
                and fee information — all available for review.
              </p>
            </div>
            <div className="compliance-links">
              {complianceLinks.map((item) => (
                <a className="compliance-link" href="#contact" key={item}>
                  <IconDocument /> {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ADMISSIONS CTA */}
      <section className="admissions-section" id="admissions">
        <div className="container">
          <div className="admissions-grid">
            <div className="admissions-copy">
              <SectionEyebrow>Begin Your Journey</SectionEyebrow>
              <h2>Start the admissions conversation today.</h2>
              <p>
                Fill in the form and our admissions team will connect with you
                within one working day with grade-specific guidance and next steps.
              </p>
              <div className="admissions-features">
                <div className="admissions-feature">
                  <IconCheck /> Grade-wise guidance available
                </div>
                <div className="admissions-feature">
                  <IconCheck /> Campus visit scheduling supported
                </div>
                <div className="admissions-feature">
                  <IconCheck /> Dedicated admissions counsellor
                </div>
              </div>
            </div>
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer" id="contact">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a className="brand" href="#top">
                <span className="brand-icon" aria-hidden="true">S</span>
                <span className="brand-text">
                  <span className="brand-name" style={{ color: "white" }}>
                    Your School Name
                  </span>
                  <span className="brand-tag" style={{ color: "rgba(147,197,253,0.7)" }}>
                    CBSE Affiliated
                  </span>
                </span>
              </a>
              <p>
                A premium, mobile-first school website demonstrating how a
                modern institution presents its academics, campus, and admissions
                experience to prospective families.
              </p>
              <div className="footer-contact-info">
                <a href="tel:+910000000000">+91 00000 00000</a>
                <a href="mailto:admissions@yourschool.edu.in">
                  admissions@yourschool.edu.in
                </a>
                <p>123 Academic Avenue, City Name</p>
              </div>
            </div>
            <div className="footer-links-grid">
              {footerGroups.map((group) => (
                <div className="footer-link-group" key={group.title}>
                  <h4>{group.title}</h4>
                  <ul>
                    {group.links.map((link) => (
                      <li key={link}>
                        <a href="#top">{link}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="footer-bottom">
            <p>CBSE disclosure access available from the compliance section above.</p>
            <p>Demo website for presentation purposes.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
