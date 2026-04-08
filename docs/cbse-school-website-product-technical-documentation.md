# CBSE School Website Product and Technical Documentation

Document version: 1.0  
Prepared for: Wisdom Park International School style redesign  
Website type: Premium, mobile-first, conversion-focused CBSE school website  
Primary objective: Increase admission enquiries and campus visit requests

## Delivery Note

This version applies the [`ui-ux-pro-max` skill](C:\Users\VC\.codex\skills\ui-ux-pro-max\SKILL.md) directly. The document is structured around the skill's decision order for new UI systems: accessibility, touch and interaction quality, performance, style consistency, responsive layout, typography and color, animation, form behavior, and navigation clarity. CBSE disclosure guidance is still cross-checked against the official references linked at the end.

---

## 1. PRODUCT OVERVIEW

### Purpose of the Website

The website should function as the school's digital admissions engine, trust platform, and information hub. It must do more than "present information." It should actively convert interested parents into qualified enquiries, reassure them about safety and academic quality, and reduce manual load on administrators by centralizing updates, disclosures, events, and communication.

The new website should:

- Position the school as premium, credible, and future-ready.
- Make it easy for parents to understand academic quality, facilities, safety, and admissions steps in under 3 minutes.
- Provide a clear conversion path from landing to enquiry to follow-up.
- Serve as a reliable source of mandatory CBSE disclosures and public information.
- Support staff in publishing updates without involving developers for every change.

### Target Audience Breakdown

#### 1. Parents

Parents are the primary decision makers and the highest-priority user segment.

Parent sub-segments:

- Preschool and primary parents seeking safety, care, values, and foundational learning.
- Middle school parents seeking balanced academics, discipline, co-curricular growth, and communication.
- Secondary and senior secondary parents seeking outcomes, board readiness, faculty quality, infrastructure, and future-readiness.

Parent expectations:

- Immediate trust signals.
- Evidence of teaching quality.
- Safety and hygiene reassurance.
- Clear fee and admissions transparency.
- Easy way to talk to the school quickly.
- Mobile-friendly browsing, often on WhatsApp-shared links.

#### 2. Students

Students influence decision-making emotionally, especially for middle and senior grades.

Student expectations:

- Attractive campus imagery.
- Clubs, sports, labs, events, and achievements.
- A modern, energetic presentation of school life.
- Proof that the school is active, not outdated.

#### 3. School Administrators

Administrators need the website to simplify communication and reduce repetitive enquiries.

Administrator needs:

- Fast content updates for notices, events, and admissions.
- Structured form submission handling.
- Easy upload of gallery media and compliance documents.
- Role-based access for office staff, marketing team, and principal office.

### Key Business Goals

#### Primary Goal

- Increase admission enquiries and campus visit bookings.

#### Secondary Goals

- Improve brand credibility in a competitive local school market.
- Demonstrate academic quality and holistic development.
- Improve communication through notices, events, and contact systems.
- Digitize enquiries, event publishing, and compliance disclosures.
- Reduce drop-off by simplifying the path from interest to action.

### Unique Value Proposition

The website should communicate this core message:

> A trusted CBSE school that combines strong academics, safe infrastructure, values-based education, and future-ready learning in one transparent, professionally managed institution.

Differentiators the site should highlight:

- CBSE-aligned academic rigor with modern pedagogy.
- Safe, well-maintained campus and child-friendly facilities.
- Balanced development across academics, sports, arts, and life skills.
- Transparent communication and accessible disclosures.
- Strong parent-school partnership.

### UI/UX Pro Max Pattern Selection

Using the `ui-ux-pro-max` skill, the recommended product pattern for this project is:

- Product type: high-trust, conversion-focused institutional website
- Primary interaction model: mobile-first discovery -> proof -> enquiry -> follow-up
- Style direction: premium minimalism with editorial academic character
- Layout pattern: structured marketing flow with controlled bento-style proof sections
- Motion pattern: low-amplitude, transform-only motion for hierarchy and feedback

Reasoning:

- A CBSE school website needs authority and warmth, not novelty-first styling.
- Parents are evaluating trust, academic quality, safety, and process clarity before they evaluate visual flair.
- Overly trendy treatments such as heavy glassmorphism, neon dark mode, brutalism, or playful claymorphism would weaken institutional credibility for this product type.
- An editorial heading system combined with a modern sans-serif UI layer gives the right balance of premium perception and operational clarity.

---

## 2. INFORMATION ARCHITECTURE

### Full Sitemap

```text
Home
About
  Vision and Mission
  Leadership Message
  School History
  Why Choose Us
  Faculty and Staff Overview
Academics
  Curriculum Overview
  Pre-Primary
  Primary
  Middle School
  Secondary / Senior Secondary
  Teaching Methodology
  Assessment and Progress
Admissions
  Admission Overview
  Eligibility by Grade
  Admission Process
  Required Documents
  Fee Enquiry / Fee Information
  FAQs
  Apply / Enquiry Form
Facilities
  Classrooms
  Science Labs
  Computer Labs
  Library
  Sports Infrastructure
  Transport
  Safety and Hygiene
Student Life
  Co-curricular Activities
  Clubs
  Sports
  Events and Celebrations
  Achievements
Gallery
  Photo Gallery
  Video Gallery
  Album Detail Pages
Contact
  Contact Details
  Campus Map
  Enquiry Form
  Visit Request
CBSE Compliance
  Mandatory Public Disclosure
  Affiliation Details
  Academic Calendar
  Fee Structure
  SMC / PTA
  Staff Details
  Results
  Certificates and Safety Documents

Utility / System Pages
  Search Results
  Thank You
  404
  Privacy Policy
  Terms
  Sitemap XML
```

### Navigation Structure

#### Header Navigation

Primary nav items:

- Home
- About
- Academics
- Admissions
- Facilities
- Student Life
- Gallery
- Contact
- CBSE Compliance

Header utility actions:

- Call now
- WhatsApp / quick message
- Enquire now
- Book a visit

Recommended desktop header behavior:

- Sticky header with compressed state on scroll.
- Top utility bar for phone, email, school timing, and quick links.
- Main nav beneath utility bar.
- Primary CTA button always visible.

Recommended mobile header behavior:

- Compact sticky bar with logo, hamburger, and persistent `Enquire` button.
- Slide-over menu with grouped links and contact shortcuts.
- Bottom floating action cluster for `Call`, `WhatsApp`, and `Enquire`.

#### Footer Navigation

Footer columns:

- About School
- Academics
- Admissions
- Student Life
- Compliance
- Contact

Footer utility items:

- Address and map link
- Phone numbers
- Email
- Social links
- CBSE affiliation number
- Mandatory Public Disclosure link
- Copyright, privacy, terms

### Page Relationships

Key relationships should support the admissions funnel:

- Home drives traffic to About, Academics, Facilities, Admissions, and Contact.
- About supports trust and links into Admissions.
- Academics explains outcomes and links into Admissions by grade.
- Facilities reinforces quality and safety, linking into Admissions and Contact.
- Student Life supports emotional engagement and links to Gallery and Admissions.
- Gallery validates campus vibrancy and links to Contact / Visit.
- Contact converts high-intent traffic into direct action.
- CBSE Compliance acts as a trust and transparency layer linked from the header, footer, and home trust band.

Recommended relationship logic:

- Every primary page should include at least one admissions CTA.
- Every proof-heavy page should include at least one trust reinforcement module.
- Every content-heavy page should end with a next-step CTA.

---

## 3. PAGE-BY-PAGE UX BREAKDOWN

### Global UX Rules Across All Pages

- Mobile-first layout with single-column priority on small screens.
- CTA visible within the first viewport on every major page.
- Section spacing should create calm, premium readability rather than crowded blocks.
- Every page should mix proof, clarity, and action.
- Hover interactions should be subtle and not playful in a childish way.
- Scroll animations should be light and purposeful: fade-up, staggered cards, image reveal, stat counters.
- Compliance and utility information should be easy to access but visually organized to avoid cluttering the premium brand.

### Home

**Page goal:** Convert first-time visitors into enquiries or campus visit requests.  
**Target user intent:** Understand whether the school is trustworthy, high-quality, and worth contacting immediately.

| Section name | Purpose | UI components used | Suggested content | UX behavior |
|---|---|---|---|---|
| Hero | Establish value and prompt action quickly | Split hero, trust badge chips, primary CTA, secondary CTA, image collage/video panel | Headline, subheadline, grade range, affiliation mention, admissions open message | Sticky CTA remains visible on scroll; subtle text fade-up; image parallax limited to desktop |
| Trust Signals | Reduce doubt fast | Logo strip, compliance badges, safety icons, quick fact pills | CBSE affiliation, years of excellence, trained faculty, campus safety, transport | Icons animate on entry; cards elevate slightly on hover |
| Principal's Message Preview | Humanize leadership | Portrait card, quote block, CTA link | 2-3 sentence trust-building note from principal | Soft fade-in; quote highlight |
| School by Numbers | Add measurable credibility | Stat cards, animated counters | Student-teacher ratio, labs, library books, sports areas, results | Count-up animation when section enters viewport |
| Programs Overview | Clarify academic offering | Program cards, tabs or vertical cards | Pre-primary, primary, middle, secondary/senior secondary | Card hover lift; mobile becomes swipe carousel |
| Why Parents Choose Us | Present differentiators | Icon cards, supporting photo, bullet clusters | Safety, personalized attention, communication, balanced development | Stagger reveal; hover underline on links |
| Facilities Preview | Showcase infrastructure quality | Image cards, media strip, facility tags | Smart classrooms, labs, library, sports, transport | Image zoom on hover; carousel on mobile |
| Student Life | Build emotional appeal | Mosaic cards, event chips, achievement banner | Clubs, annual day, excursions, sports day, student councils | Horizontal scroll on mobile; image hover overlay on desktop |
| Testimonials | Provide social proof | Quote slider, parent video testimonial, rating chips | Parent voices, alumni or student quotes | Auto-advance with pause on hover; swipe on mobile |
| Events and Announcements | Show school is active | Timeline cards, event teaser list | Upcoming events, admissions dates, orientation, exams, celebrations | Filter tabs; quick CTA to details or contact |
| Enquiry CTA Band | Capture mid-scroll intent | Form teaser, CTA buttons, trust microcopy | "Talk to admissions", callback promise, office hours | Button pulse only on initial load, not repeated |
| Mandatory Disclosure Teaser | Build transparency | Compliance card, document links | Affiliation details, fee structure, safety certificates | Minimal animation; focus on clarity and accessibility |
| Final CTA | Close the page with action | High-contrast banner, inquiry form or appointment CTA | Book a campus visit, request a call, download brochure | Strong contrast, sticky mobile CTA reinforcement |

### About

**Page goal:** Build institutional credibility and emotional trust.  
**Target user intent:** Learn who runs the school, what it stands for, and whether it feels dependable.

| Section name | Purpose | UI components used | Suggested content | UX behavior |
|---|---|---|---|---|
| Page Hero | Establish institutional identity | Banner, breadcrumb, key message | School story, values, leadership-driven introduction | Soft image overlay with slow zoom |
| Vision and Mission | Define educational philosophy | Two-column statement cards | Vision, mission, core values | Reveal one card at a time on scroll |
| Leadership Message | Human trust anchor | Profile block, signature card, quote panel | Message from principal/chairperson | Portrait swap / quote emphasis on hover |
| School Journey | Build heritage | Timeline, milestone cards | Founding year, expansions, achievements | Horizontal scroll on mobile; animated progress line |
| Why Choose Us | Distill differentiators | Feature grid | Academic care, facilities, discipline, communication | Hover border accent and icon animation |
| Faculty Snapshot | Showcase people quality | Staff cards, stats, qualification highlight | Teacher experience, training culture, counseling support | Filter or accordion for departments |
| Campus Ethos | Show learning environment | Photo-text split blocks | Safe campus, value education, inclusive culture | Image reveal masks on scroll |
| Accreditations and Recognitions | Add proof | Badge strip, document CTA | Affiliation details, awards, certifications | Minimal hover only |
| CTA | Move to next action | Button group, inline contact card | Apply, visit, call admissions | Sticky on mobile bottom bar |

### Academics

**Page goal:** Prove academic structure, rigor, and developmental depth.  
**Target user intent:** Understand what children will learn, how they will be taught, and whether outcomes are strong.

| Section name | Purpose | UI components used | Suggested content | UX behavior |
|---|---|---|---|---|
| Page Hero | Set academic confidence | Hero banner, grade badges | CBSE curriculum, age-group structure | Fade-in text with supporting icons |
| Curriculum Philosophy | Explain academic approach | Rich text blocks, icon points | Conceptual learning, experiential learning, assessment approach | Accordion for deeper detail |
| Stage Overview | Organize grade bands | Segmented tabs or stacked cards | Pre-primary, primary, middle, secondary, senior secondary | Tabs on desktop, accordion on mobile |
| Teaching Methodology | Differentiate pedagogy | Process cards, classroom imagery | Activity-based learning, labs, projects, digital tools | Step-by-step reveal |
| Assessment and Reporting | Reduce uncertainty | Timeline / flow diagram | Internal assessment, progress reporting, parent updates | Motion path animation as user scrolls |
| Academic Support | Reassure on outcomes | Support cards | Remedial support, counseling, enrichment, Olympiads | Hover expansion |
| Faculty Quality | Reinforce trust | Qualification metrics, teacher panel | Qualified faculty, training frequency, subject experts | Counter animation and modal drilldown |
| Results and Achievements | Show measurable success | Tables, charts, achievement cards | Board performance, competitions, scholarships | Animated bar visuals kept lightweight |
| Academic CTA | Convert intent | Grade-specific CTA cards | Request curriculum discussion, admissions enquiry | Sticky contact prompt on mobile |

### Admissions

**Page goal:** Remove friction and convert high-intent users.  
**Target user intent:** Learn eligibility, process, documents, and next steps quickly.

| Section name | Purpose | UI components used | Suggested content | UX behavior |
|---|---|---|---|---|
| Page Hero | Orient users fast | Hero, CTA buttons, quick facts | Admissions open, grade intake, contact shortcut | Hero CTA remains above fold |
| Why Apply Here | Add final persuasion | Benefit cards, testimonial snippet | Learning quality, safety, outcomes, parent support | Hover lift and icon accent |
| Admission Process | Make process simple | Stepper / timeline | Enquiry, counseling, campus visit, form, assessment, admission confirmation | Progress-step animation |
| Eligibility by Grade | Reduce confusion | Table or accordion | Age criteria, entry classes, intake notes | Accordion with inline clarifications |
| Documents Required | Reduce back-and-forth | Checklist cards | Birth certificate, transfer certificate, photos, reports, ID proofs | Expandable mobile checklist |
| Fee Information / Enquiry | Balance transparency and sensitivity | Fee bands, CTA to consult office | Admission fee, annual charges, transport note, scholarship note if applicable | Modal or expandable details |
| FAQs | Remove objections | Searchable accordion | Transfer, transport, sibling preference, timing, language, assessments | Smooth accordion transitions |
| Admission Enquiry Form | Capture lead | Multi-step form, consent checkbox, success state | Parent details, child grade, location, phone, preferred contact mode | Inline validation, progress bar, sticky submit button on mobile |
| Follow-up Assurance | Build confidence after form | Microcopy card, trust note | "Admissions team will contact within X hours" | Success confirmation with next steps |

### Facilities

**Page goal:** Show campus quality and safety standards.  
**Target user intent:** Verify whether the physical environment is safe, modern, and worth the fee.

| Section name | Purpose | UI components used | Suggested content | UX behavior |
|---|---|---|---|---|
| Page Hero | Set premium campus perception | Visual hero with image gallery | Campus overview, safety-first positioning | Slow image pan |
| Facilities Grid | Provide a scannable summary | Feature cards with media | Smart classrooms, labs, library, infirmary, transport | Hover image zoom and label reveal |
| Classroom Experience | Make teaching spaces tangible | Split-layout module | Classroom setup, digital boards, ergonomics | Scroll-triggered image reveal |
| Labs and Library | Highlight academic infrastructure | Image cards, metrics | Science labs, computer labs, library resources | Subtle stagger animation |
| Safety and Hygiene | Address parent concern directly | Compliance checklist, icon tiles | CCTV, fire safety, sanitation, filtered water, medical support | High-clarity content, low-animation |
| Transport | Explain convenience | Route highlights, policy snippets, CTA | GPS tracking concept, staff support, safety protocols | Expand/collapse route details |
| Sports and Wellness | Show balanced development | Photo strip, feature list | Indoor/outdoor sports, yoga, physical education | Swipe gallery on mobile |
| Facility CTA | Convert infrastructure interest to visit | Visit card, CTA banner | Schedule campus tour | Prominent button anchored near section end |

### Student Life

**Page goal:** Create aspiration and emotional connection.  
**Target user intent:** See whether the school offers a vibrant, balanced student experience.

| Section name | Purpose | UI components used | Suggested content | UX behavior |
|---|---|---|---|---|
| Page Hero | Frame school life as vibrant and holistic | Motion-enabled collage hero | Student activities, celebrations, clubs | Gentle staggered image reveal |
| Co-curricular Overview | Demonstrate breadth | Icon grid, category cards | Music, dance, art, debate, robotics, environmental clubs | Hover flip or overlay details |
| Sports Culture | Showcase energy | Media panel, stat highlights | Annual sports, coaching, participation | Video teaser play on interaction |
| Clubs and Leadership | Show student agency | Card grid | Student council, house system, club participation | Card hover and deep-link CTA |
| Celebrations and Events | Present school vibrancy | Event timeline, gallery cards | Annual day, cultural events, field trips | Scroll-linked timeline |
| Achievements | Build aspiration | Badge cards, quote snippets | Competition wins, student achievements | Counter and card reveal |
| Student Voice | Add authenticity | Student testimonial slider | Student experiences and growth stories | Swipe support and pause-on-hover |
| CTA | Connect emotion to action | Banner CTA | Visit campus, view gallery, enquire | Persistent mobile CTA |

### Gallery

**Page goal:** Let users visually verify school quality and energy.  
**Target user intent:** Browse photos/videos of campus, classrooms, events, and student activities.

| Section name | Purpose | UI components used | Suggested content | UX behavior |
|---|---|---|---|---|
| Gallery Hero | Introduce visual storytelling | Hero with category filters | Campus life in pictures and videos | Light fade-in only |
| Filter Controls | Improve findability | Filter chips, search, tabs | Campus, events, academics, sports, celebrations | Active filter state clearly visible |
| Featured Albums | Promote best assets | Large album cards | Admissions-worthy photo albums | Hover scale and overlay CTA |
| Photo Masonry | Provide immersive browsing | Masonry grid, lightbox | High-quality school photos | Lazy loading, pinch/zoom, keyboard nav |
| Video Gallery | Add motion proof | Video cards, thumbnails | Campus tour, annual day, classroom activity | Deferred video load until interaction |
| Album Detail | Support deep engagement | Carousel, captions, metadata | Event date, category, description | Smooth transitions and URL-shareable pages |
| Gallery CTA | Convert inspiration into enquiry | Inline CTA card | "See it in person" campus visit prompt | CTA appears after user scroll depth |

### Contact

**Page goal:** Make it effortless to reach the school.  
**Target user intent:** Call, message, visit, or submit a query with minimal effort.

| Section name | Purpose | UI components used | Suggested content | UX behavior |
|---|---|---|---|---|
| Contact Hero | Reduce hesitation | Headline, quick actions | Call, email, visit, admissions help | Large tap-friendly actions on mobile |
| Contact Cards | Present direct channels | Contact cards, icons | Phone, admissions email, office address, timings | Hover accent and copy-to-clipboard |
| Enquiry Form | Capture contact leads | Smart form, subject selector | General enquiry, admissions, transport, career | Inline validation and instant success state |
| Campus Map | Aid physical visits | Map embed with directions button | Campus location, landmarks, route link | Map loads lazily to preserve performance |
| Visit Booking | Convert serious intent | Appointment form or scheduling CTA | Preferred date/time, grade of child | Calendar selector, success confirmation |
| FAQ / Quick Help | Reduce support calls | Accordion | Office timings, documents, response time | Simple slide animation |
| Final Assistance CTA | Offer fallback support | WhatsApp CTA, callback CTA | Need urgent help? Talk to admissions | Floating CTA on mobile |

### CBSE Compliance

**Page goal:** Build transparency and meet disclosure obligations.  
**Target user intent:** Verify affiliation, governance, staff, fees, certificates, and required public documents.

| Section name | Purpose | UI components used | Suggested content | UX behavior |
|---|---|---|---|---|
| Compliance Hero | Establish transparency | Clean hero, trust note | Mandatory Public Disclosure and CBSE transparency statement | Minimal animation for seriousness |
| Quick Compliance Index | Improve discoverability | Side nav / anchor links, sticky TOC | Jump to affiliation, certificates, fees, SMC, PTA, staff, results | Sticky side panel on desktop |
| General Information | Show identity basics | Data table / key-value cards | School name, affiliation no., school code, address, principal, email, contact | Printable layout |
| Documents and Certificates | Publish required proof | Download table, document cards | Affiliation letter, society registration, recognition, safety certificates, water/health/sanitation | Accessible downloads with file size labels |
| Result and Academics | Publish required operational data | Tables | Fee structure, academic calendar, SMC, PTA, 3-year results | Sortable tables where useful |
| Staff (Teaching) | Publish prescribed details | Structured tables, linked staff lists | Principal, vice principal, headmaster, PGT/TGT/PRT details, special educator, counselor | Download CSV/PDF optional |
| Infrastructure | Disclose core infrastructure metrics | Data cards and tables | Campus area, classrooms, labs, library, toilets, CWSN toilets, inspection video link | High clarity, no decorative overload |
| Legal / Policy Links | Centralize supporting materials | Policy list | Privacy, grievance, anti-bullying, child safety, committee pages if applicable | Persistent footer duplication |
| Compliance Support CTA | Offer clarification without blocking access | Contact panel | For official clarifications contact office | Simple text-first module |

---

## 4. HOMEPAGE (DETAILED WIREFRAME LEVEL)

### Homepage Strategy

The homepage should behave like a carefully sequenced admissions landing page, not a general brochure. The structure should move users through four psychological stages:

1. Immediate credibility
2. Evidence of quality
3. Emotional connection
4. Clear next action

### Recommended Section Order

1. Sticky header with CTA
2. Hero
3. Trust signal strip
4. Stats / proof section
5. Programs overview
6. Why choose us
7. Facilities preview
8. Student life preview
9. Testimonials
10. Events and announcements
11. Principal / leadership assurance
12. Mandatory disclosure teaser
13. Final CTA band
14. Footer

### Hero Section

#### Goal

Make parents instantly understand:

- What kind of school this is
- Why it is worth trusting
- What action they should take next

#### Suggested Hero Copy Structure

Headline example:

> Where Strong Academics Meet Safe, Future-Ready Schooling

Subheadline example:

> A premium CBSE learning environment focused on academic excellence, values, confidence, and holistic growth from foundational years to senior grades.

Primary CTA:

- Enquire Now

Secondary CTA:

- Book a Campus Visit

Supporting proof chips:

- CBSE-aligned curriculum
- Safe and well-managed campus
- Experienced faculty
- Admissions open for 2026-27

#### Layout Structure

Desktop:

- 12-column grid
- Left content block spans 5 columns
- Right visual block spans 7 columns
- Content block includes heading, subheading, CTA row, trust chips
- Visual block includes either layered campus imagery, student-life montage, or short muted hero video

Tablet:

- 8-column layout
- Content first, visual second

Mobile:

- Single-column stack
- Headline, subheadline, CTA row, trust chips, then visual
- CTA buttons full-width or 2-up depending on viewport width

#### Visual Hierarchy

- Most important: headline
- Second: CTA row
- Third: supporting proof chips
- Fourth: hero imagery

#### Conversion Triggers

- Strong admissions-focused value proposition
- Immediate proof without scrolling
- Two paths for different intent levels: `Enquire` and `Visit`
- Phone / WhatsApp access nearby for high-intent parents

### Trust Signals

#### Goal

Reduce hesitation immediately after the hero.

#### Content Ideas

- CBSE affiliation number / status
- X+ years of educational excellence
- Safe transport and hygiene protocols
- Qualified faculty and counselor support
- Parent communication system

#### Layout

- 4 to 6 horizontally aligned cards on desktop
- 2-column grid on tablet
- swipeable mini cards on mobile

#### UX Notes

- Use concise, proof-like copy
- Avoid oversized decorative illustrations
- Keep background contrast distinct from hero

### Stats Section

#### Goal

Translate school credibility into measurable proof.

#### Suggested Stats

- Student-teacher ratio
- Number of classrooms / labs
- Library holdings
- Board result percentage or distinction count
- Number of annual activities / clubs

#### Layout

- 4-card grid on desktop
- 2x2 on tablet
- stacked cards on mobile

#### UX Notes

- Animated count-up once only
- Add one-line context under every number

### Programs Overview

#### Goal

Help parents locate the correct academic band quickly.

#### Suggested Cards

- Early Years
- Primary School
- Middle School
- Secondary / Senior Secondary

#### Card Anatomy

- Program name
- Age / grade band
- One-line promise
- Key outcomes
- CTA: Explore academics

#### Layout

- Equal-height cards in a 4-column grid on desktop
- 2-column grid on tablet
- horizontal snap carousel on mobile

### Facilities Preview

#### Goal

Show premium infrastructure without forcing users to visit the Facilities page.

#### Recommended Preview Blocks

- Smart classrooms
- Science and computer labs
- Library
- Sports and play areas
- Safety and transport

#### Layout

- Image-led asymmetric grid
- Large feature card plus smaller secondary cards

#### UX Notes

- Use authentic photography
- Each card should have direct page links
- Do not overuse stock images

### Testimonials

#### Goal

Provide parent-centered reassurance and reduce perceived risk.

#### Recommended Testimonial Mix

- 2 parent quotes
- 1 student quote
- optional short video testimonial

#### Layout

- Carousel with large quote and smaller preview cards
- Video card can sit beside slider on desktop

#### UX Notes

- Show full name initials or first name + class if privacy-sensitive
- Add context such as "Parent of Grade 5 student"

### Events

#### Goal

Signal that the school is active, relevant, and organized.

#### Content Types

- Upcoming admissions events
- Orientation dates
- school annual day
- sports day
- examination updates
- workshops

#### Layout

- 3-card preview grid with date badges
- `View all events` CTA

### Final CTA

#### Goal

Capture users who have consumed enough proof and are ready to act.

#### Recommended Design

- High-contrast full-width section
- Split layout: persuasion copy on left, CTA cluster or short form on right

Suggested messaging:

> Ready to explore the right school for your child?

Supporting line:

> Speak with our admissions team, plan a campus visit, or request a callback today.

CTA options:

- Enquire Now
- Book a Visit
- Call Admissions

### Homepage Layout Summary

#### Grid

- Desktop: 12-column responsive grid with max-width container of 1280px to 1440px
- Tablet: 8-column layout
- Mobile: single-column flow with content priority and large tap targets

#### Spacing Rhythm

- Hero top/bottom padding: 80-112px desktop, 48-64px mobile
- Standard section spacing: 72-96px desktop, 48-64px mobile
- Internal card padding: 20-28px

#### Conversion Triggers Used Throughout

- Repeated but non-intrusive CTAs
- Multiple trust moments
- Human proof: leadership, parents, students
- Process clarity
- Mobile tap convenience
- Short path from proof to action

---

## 5. UI DESIGN SYSTEM

### Design Principles

- Premium, calm, and trustworthy
- Modern, not trendy for its own sake
- Academic, but not old-fashioned
- Child-friendly in warmth, parent-friendly in seriousness
- Strong readability on mobile

### Color Palette

#### Brand Palette

- Primary 900: `#0D2B45`  
  Use for header, footer, key headings, premium sections

- Primary 700: `#15476C`  
  Use for buttons, links, and active states

- Primary 500: `#2B6B94`  
  Use for supporting UI accents

- Secondary Gold 600: `#C6922E`  
  Use for trust highlights, badge accents, premium emphasis

- Secondary Gold 100: `#F8E8C6`  
  Use for subtle backgrounds and highlight chips

- Accent Teal 600: `#167C74`  
  Use for positive states, environmental / wellness cues, secondary highlights

- Accent Coral 500: `#D96B4D`  
  Use sparingly for event highlights or warm CTA support

#### Neutral Palette

- Neutral 950: `#111827`
- Neutral 900: `#1F2937`
- Neutral 700: `#4B5563`
- Neutral 500: `#6B7280`
- Neutral 300: `#D1D5DB`
- Neutral 200: `#E5E7EB`
- Neutral 100: `#F3F4F6`
- Neutral 50: `#FAFAF9`
- Surface Warm: `#FFFDF8`

#### Semantic Colors

- Success: `#0F8A5F`
- Warning: `#D98E04`
- Error: `#C13C3C`
- Info: `#2367A2`

### Typography System

#### Font Pairing

- Display / editorial headings: `Fraunces`, serif fallback
- UI and body text: `Manrope`, sans-serif fallback
- Data / technical labels: `IBM Plex Mono`, monospace fallback

Rationale:

- `Fraunces` adds premium academic character without becoming overly traditional.
- `Manrope` provides clean readability for forms, tables, and mobile-heavy use.
- `IBM Plex Mono` creates clear distinction for codes, compliance numbers, and metadata.

#### Type Scale

- Display XL: 56 / 64 / 700
- Display L: 48 / 56 / 700
- H1: 40 / 48 / 700
- H2: 32 / 40 / 700
- H3: 26 / 34 / 650
- H4: 22 / 30 / 650
- Body L: 18 / 30 / 500
- Body M: 16 / 26 / 500
- Body S: 14 / 22 / 500
- Caption: 12 / 18 / 600

Typography rules:

- Keep line lengths between 55 and 75 characters for text-heavy sections.
- Do not use justified body text.
- Use sentence case for most UI labels.
- Reserve all-caps only for tiny metadata labels and chips.

### Spacing System

Base unit: 4px

Spacing scale:

- `1`: 4px
- `2`: 8px
- `3`: 12px
- `4`: 16px
- `5`: 20px
- `6`: 24px
- `8`: 32px
- `10`: 40px
- `12`: 48px
- `16`: 64px
- `20`: 80px
- `24`: 96px

Usage:

- Card padding: 20-28px
- Section gutters: 16px mobile, 24px tablet, 32px desktop
- Button gap in CTA groups: 12-16px

### Border Radius

- Small controls: 10px
- Cards: 18px
- Large feature cards: 24px
- Pills / chips: 999px

### Shadows

- Shadow S: `0 4px 12px rgba(13, 43, 69, 0.08)`
- Shadow M: `0 12px 30px rgba(13, 43, 69, 0.10)`
- Shadow L: `0 20px 50px rgba(13, 43, 69, 0.14)`

### Button Styles

#### Primary Button

- Background: Primary 700
- Text: white
- Radius: 14px
- Padding: 14px 22px
- Hover: background darkens, subtle upward translation by 1-2px
- Focus: 2px outline with gold halo

#### Secondary Button

- Background: transparent
- Border: 1.5px solid Primary 700
- Text: Primary 700
- Hover: fill with faint primary tint

#### Accent Button

- Background: Secondary Gold 600
- Text: Primary 900
- Hover: slightly deepen gold and add shadow

#### Tertiary / Text Button

- Text link with animated underline
- Used inside cards and section intros

### Card Components

Card variants:

- Feature card
- Program card
- Testimonial card
- Facility media card
- Event card
- Compliance document card
- Metric card

Shared card rules:

- Strong internal hierarchy
- Clear title, support text, optional image, CTA
- Use shadows sparingly
- Maintain equal-height behavior in repeating grids where comparison matters

### Form Design

Form principles:

- Short, clear, low-friction
- Step-based for admission enquiries if more than 6 fields
- Label above input
- No placeholder-only labels
- Field grouping by meaning
- Inline validation, never surprise users only after submit

Input styling:

- Height: 48-52px
- Radius: 12px
- Border: neutral 300
- Focus: primary border + soft outer ring
- Error: red border + contextual message below field

### Iconography Style

- Outline or two-tone line icons
- Rounded edges, not sharp corporate geometry
- Use consistent stroke width
- Avoid cartoon icons
- Use icons only to support scanning, not decorate every heading

### Motion System

- Fade-up: 250-400ms
- Stagger cards by 50-80ms
- Counter animation only once
- Hover transform max 2-4px
- Respect `prefers-reduced-motion`

### Skill-Enforced UI Quality Rules

These rules are taken from the `ui-ux-pro-max` skill and should be treated as build-time acceptance criteria, not optional polish.

#### Accessibility Rules

- Text contrast must meet at least 4.5:1 for normal text.
- Every icon-only control must have an accessible label.
- Focus states must remain visible; do not remove focus rings.
- Heading hierarchy must remain sequential.
- Meaningful images must have descriptive alt text.
- Color must never be the only carrier of meaning.

#### Touch and Interaction Rules

- Minimum interactive target: 44x44px.
- Minimum spacing between touch targets: 8px.
- Primary actions cannot rely on hover-only behavior.
- Async buttons must show a loading state and prevent duplicate submission.
- Pressed, hover, disabled, and focus states must be visually distinct.

#### Performance Rules

- Use responsive image sizing with reserved dimensions to avoid CLS.
- Defer non-critical videos and heavy embeds until interaction.
- Lazy-load below-the-fold media and route-split non-critical UI.
- Use transform and opacity for animation; do not animate layout properties.
- Keep third-party scripts minimal and async/deferred.

#### Layout Rules

- Design from mobile up, starting at 360-375px widths.
- Prevent horizontal overflow at all breakpoints.
- Use a consistent 4px / 8px spacing rhythm.
- Ensure sticky headers and floating CTA bars do not cover content.
- Preserve readable text measure on larger screens; avoid edge-to-edge long-form text.

#### Visual Consistency Rules

- Use one icon family and one stroke style throughout.
- Use semantic tokens instead of hardcoded one-off colors in implementation.
- Do not use emoji as structural icons.
- Keep elevation values on a fixed shadow scale.
- Use one primary CTA style per page and subordinate secondary actions clearly.

---

## 6. COMPONENT LIBRARY

### Navbar

Required states:

- Default
- Scrolled / compressed
- Open mobile menu
- Transparent-over-hero optional state

Included elements:

- Logo
- Primary navigation
- Admissions CTA
- Phone / utility links
- Mobile drawer

Functional notes:

- Sticky on all marketing pages
- Keyboard accessible mega or dropdown menus if used
- Contact shortcuts inside mobile drawer

### Footer

Required content:

- Brand block
- Quick links
- Admissions links
- Contact info
- CBSE disclosure shortcut
- Social links
- Legal links

Functional notes:

- Must include clickable phone and email
- Must include address and map deep link

### Cards

Recommended reusable card set:

- `ProgramCard`
- `FacilityCard`
- `EventCard`
- `TestimonialCard`
- `StatCard`
- `GalleryAlbumCard`
- `DocumentCard`
- `FeatureCard`

Common props:

- title
- description
- image
- icon
- href
- tag / badge
- CTA text

### Forms

Core form components:

- Text input
- Phone input
- Select
- Radio group
- Checkbox / consent
- Textarea
- Multi-step progress bar
- Inline success state

Form-specific modules:

- Admission enquiry form
- Contact form
- Visit request form
- Newsletter / notification opt-in form

### Modals

Use cases:

- Quick enquiry modal
- Video lightbox
- Gallery image preview
- Download brochure form gate if used

Rules:

- Never block critical compliance access behind a modal
- Escape key and click-away supported
- Focus trap required

### Sliders

Use cases:

- Testimonials
- Gallery highlights
- facility preview on mobile

Rules:

- Swipe support
- visible progress / pagination
- pause auto-play on hover and focus

### Tables

Critical for CBSE data.

Required table types:

- Fee structure table
- Academic calendar list
- SMC list
- PTA list
- Results tables
- Staff details table
- Compliance document listing

Table behavior:

- Responsive stacking or horizontal scroll on mobile
- Sticky header on desktop where useful
- Export / print optional for admin

---

## 7. FUNCTIONAL FEATURES

### Core Features

#### 1. Admission Enquiry Form

Purpose:

- Capture high-intent leads in a structured format.

Recommended fields:

- Parent name
- Mobile number
- Email
- Child name
- Grade interested in
- Current school
- Preferred academic year
- City / locality
- Preferred callback time
- Message
- Consent checkbox

Required capabilities:

- Save to database
- Send email notification to admissions team
- Send confirmation message to user
- Push to CRM / Google Sheet / admin dashboard
- Track source page / campaign UTM parameters

Advanced recommendations:

- Lead scoring by grade, location, and urgency
- Duplicate detection by phone or email
- Assign follow-up status to admin users

#### 2. Contact System

Purpose:

- Convert support and admissions questions into manageable requests.

Capabilities:

- General contact form
- direct call and email shortcuts
- office hours display
- embedded map
- callback request
- WhatsApp integration optional

Routing logic:

- Admissions enquiries route to admissions inbox
- General queries route to front office
- Career-related queries route to HR if included later

#### 3. Gallery System

Purpose:

- Manage visual proof of campus and student life.

Capabilities:

- Album categories
- Photo uploads
- Video embeds or hosted videos
- Featured albums on homepage
- SEO-friendly album pages
- lazy loading

Admin needs:

- Drag-and-drop upload
- album cover image
- captions and alt text
- publish / unpublish controls

#### 4. Events System

Purpose:

- Keep the site current and active while reducing manual announcement work.

Capabilities:

- Event listing page
- Upcoming / past event states
- event detail pages
- featured events on homepage
- event date, venue, audience tag
- optional RSVP / enquiry CTA

### Advanced Features

#### 1. Admin Dashboard (Overview Only)

Purpose:

- Centralize website operations for staff.

Dashboard widgets:

- New enquiries today
- pending follow-ups
- recent contact messages
- upcoming events
- latest gallery uploads
- compliance documents due for refresh

Role suggestions:

- Super Admin
- Admissions Admin
- Content Editor
- Compliance Officer

#### 2. Parent Login (Concept)

This should remain phase 2 unless already supported by school ERP.

Concept scope:

- Noticeboard
- homework or academic portal deep-link
- circular downloads
- transport alerts
- report access via integration

Recommended product decision:

- Do not build a full standalone parent system unless tied to existing ERP/SIS.
- Prefer SSO or deep-link integration with the existing school ERP.

#### 3. Notification System

Purpose:

- Improve communication and return visits.

Possible channels:

- Email notifications
- SMS integration
- WhatsApp notifications through approved provider
- in-site announcement banner

Use cases:

- admission open alerts
- event reminders
- holiday notices
- document / compliance updates

---

## 8. TECHNICAL ARCHITECTURE

### Recommended Tech Stack

#### Frontend

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Motion library such as Framer Motion for controlled page animation
- React Hook Form + Zod for forms and validation

Why:

- Excellent performance profile
- SEO-friendly rendering
- ISR / static generation for content pages
- strong developer ecosystem
- scalable component-driven architecture

#### Backend / CMS

Recommended approach: hybrid headless CMS + custom application APIs

- Strapi for content management and admin UI
- Node.js APIs through Next.js route handlers or a separate service if needed

Why:

- Non-technical staff can manage pages, events, galleries, testimonials, and documents
- structured content modeling
- role-based content permissions
- easy media handling and publishing workflow

#### Database

- PostgreSQL

Why:

- Reliable relational model
- strong reporting support
- suitable for enquiries, content references, and compliance records

#### File / Media Storage

- Amazon S3, Cloudflare R2, or equivalent object storage
- CDN-backed delivery for images and downloadable documents

#### Notifications

- Email: Resend or SendGrid
- SMS / WhatsApp: provider based on local compliance and budget

#### Analytics

- Google Analytics 4
- Google Tag Manager
- optional Meta Pixel for admissions campaigns

### CMS vs Custom Build

#### Recommended Decision

Use a headless CMS for content-heavy areas and custom build for workflows.

CMS-managed content:

- Home page modular sections
- About content
- academic programs
- facilities
- student life content
- gallery
- events
- testimonials
- compliance documents and tables
- global navigation and footer

Custom workflow modules:

- admission enquiry pipeline
- lead tracking
- admin follow-up dashboard
- notification routing
- integration with CRM / ERP

Why not a fully custom-only build:

- Higher maintenance
- Slower content updates
- unnecessary dependency on developers for routine edits

Why not a CMS-only build:

- Admissions handling, lead routing, analytics enrichment, and workflow status management typically need custom logic

### Suggested Folder Structure

```text
/apps
  /web
    /src
      /app
        /(marketing)
          /page.tsx
          /about
          /academics
          /admissions
          /facilities
          /student-life
          /gallery
          /contact
          /cbse-compliance
        /api
          /enquiries
          /contact
          /events
          /search
      /components
        /layout
        /sections
        /cards
        /forms
        /tables
        /modals
        /gallery
      /lib
        /api
        /seo
        /analytics
        /validation
        /utils
      /styles
      /types
  /cms
    /config
    /content-types
    /components
    /plugins

/packages
  /ui
    /src
      /tokens
      /components
  /config
  /types

/docs
  cbse-school-website-product-technical-documentation.md
```

### Basic Database Schema

#### Core Tables

`users`

- id
- name
- email
- password_hash
- role_id
- status
- created_at

`roles`

- id
- name
- permissions_json

`pages`

- id
- slug
- title
- seo_title
- seo_description
- status
- content_json
- published_at

`site_settings`

- id
- school_name
- logo_url
- phone_primary
- phone_secondary
- email
- address
- affiliation_number
- school_code
- social_links_json

#### Admissions / Communication

`enquiries`

- id
- source_page
- campaign_source
- parent_name
- phone
- email
- child_name
- grade_interest
- academic_year
- locality
- message
- status
- assigned_to
- created_at

`contact_messages`

- id
- category
- name
- phone
- email
- message
- status
- created_at

`visit_requests`

- id
- parent_name
- phone
- email
- grade_interest
- preferred_date
- preferred_time
- status
- created_at

#### Content

`programs`

- id
- slug
- title
- grade_band
- summary
- details_json
- image_url
- sort_order

`facilities`

- id
- slug
- title
- description
- image_url
- feature_points_json
- sort_order

`events`

- id
- slug
- title
- summary
- description
- start_date
- end_date
- venue
- category
- featured
- hero_image_url
- status

`testimonials`

- id
- name
- role_label
- quote
- image_url
- featured

`gallery_albums`

- id
- slug
- title
- category
- cover_image_url
- description
- event_date
- featured

`gallery_media`

- id
- album_id
- media_type
- file_url
- alt_text
- caption
- sort_order

#### Compliance

`compliance_documents`

- id
- category
- title
- document_url
- effective_date
- expiry_date
- status
- sort_order

`staff_members`

- id
- name
- designation
- qualification
- department
- type
- display_on_site

`board_results`

- id
- academic_year
- class_level
- registered_students
- passed_students
- pass_percentage
- remarks

`committees`

- id
- type
- title
- members_json
- academic_year

### API Requirements

#### Public APIs

- `GET /api/programs`
- `GET /api/facilities`
- `GET /api/events`
- `GET /api/gallery/albums`
- `GET /api/testimonials`
- `GET /api/compliance`
- `POST /api/enquiries`
- `POST /api/contact`
- `POST /api/visit-request`

#### Admin / Protected APIs

- `POST /api/admin/events`
- `PATCH /api/admin/events/:id`
- `POST /api/admin/gallery`
- `POST /api/admin/compliance-documents`
- `PATCH /api/admin/enquiries/:id`
- `GET /api/admin/dashboard`

#### Integration APIs

- CRM webhook for new enquiries
- ERP deep-link or SSO endpoints if parent login is integrated later
- analytics event dispatch hooks

### Security and Governance

- Use server-side validation on all forms
- Rate-limit public form endpoints
- Implement spam protection via honeypot + invisible challenge
- Encrypt secrets and API keys
- Store minimal sensitive personal data
- Add audit logs for admin content changes
- Ensure document uploads are virus-scanned or storage-validated

---

## 9. SEO + PERFORMANCE STRATEGY

### On-Page SEO Structure

#### Target SEO Themes

- School name + city
- CBSE school in [location]
- best school in [location]
- admissions open school in [location]
- CBSE affiliated school with facilities / transport / labs

#### Page-Level SEO Essentials

- One H1 per page
- Structured H2 and H3 hierarchy
- Unique title and meta description for each page
- descriptive image alt text
- internal links between related pages
- FAQ schema for admissions and contact
- organization and educational organization schema
- local business schema for contact page

#### Content SEO Strategy

- Use parent-language phrases, not only institutional jargon
- Include specific grade-level keywords
- Add event and gallery content consistently to keep freshness signals active
- Use location references naturally in page copy

### Page Speed Optimization

- Use server rendering / static generation where appropriate
- Convert images to modern formats and responsive sizes
- Lazy-load below-the-fold images and media
- Defer heavy video embeds until interaction
- Optimize fonts with subsetting and limited weights
- Use CDN for images, documents, and static assets
- Keep third-party scripts tightly controlled
- Cache CMS responses where safe
- Use route-level code splitting

### Core Web Vitals Targets

- LCP under 2.5s
- INP under 200ms
- CLS under 0.1

### Mobile-First Design Approach

- Begin content prioritization from 360px width upward
- Make CTA buttons thumb-friendly
- Ensure tables become cards or horizontal scroll containers
- Reduce decorative animation on mobile
- Use compressed headers and bottom action shortcuts

---

## 10. CONVERSION OPTIMIZATION STRATEGY

### CTA Placements

Primary CTA placements:

- Header persistent CTA
- Hero section
- Mid-page enquiry block
- End-of-page CTA on all main pages
- Floating mobile CTA

Secondary CTA placements:

- Facilities page visit prompt
- About page admissions prompt
- Testimonials section CTA
- events section CTA
- contact page callback CTA

### Funnel Design

#### Funnel Path

Landing page -> proof and differentiation -> admissions CTA -> enquiry form -> thank you page -> admin follow-up -> call / visit scheduling

#### Funnel Stages

1. Awareness  
   Pages: Home, About, Gallery, Student Life

2. Evaluation  
   Pages: Academics, Facilities, Admissions, Compliance

3. Action  
   Pages / modules: Enquiry form, Visit request, Call CTA, Contact page

4. Follow-up  
   Internal operations: dashboard, CRM, email / SMS confirmation

### Trust-Building Elements

- CBSE affiliation and compliance visibility
- Principal and leadership presence
- parent testimonials
- results and academic performance
- facility imagery
- safety certificates and hygiene references
- active events and recent updates
- clear address and real contact methods

### Objection Handling

Likely parent objections:

- Is the school really good academically?
- Is the campus safe?
- Is communication responsive?
- Is the fee worth it?
- Is the school active and well-managed?

The website should answer these objections proactively on major pages.

### Recommended Measurement Plan

Track:

- CTA click-through rate by page
- enquiry form completion rate
- call button clicks
- WhatsApp clicks
- visit request conversions
- page scroll depth
- homepage section engagement
- drop-off field analysis for forms

---

## 11. DESIGN STYLE DIRECTION

### Visual Tone

The visual direction should feel:

- Premium
- Modern
- Warm
- Disciplined
- Aspirational
- Credible

The site should not feel like:

- a generic school template
- an overcrowded local brochure site
- a cartoonish preschool-only brand
- a cold corporate portal

### Imagery Style

Recommended imagery:

- Authentic campus photography
- bright natural light
- students engaged in real learning and activities
- tidy classrooms and well-maintained facilities
- diverse moments: academics, sports, arts, celebrations

Image direction rules:

- Prefer candid over staged where possible
- Avoid low-resolution banners
- Use consistent color grading
- include parents only where contextually useful, not everywhere

### Do's

- Use editorial-style section openings with disciplined whitespace
- Pair real photography with concise, proof-led copy
- Maintain strong contrast and readability
- Use warm premium accents like muted gold rather than flashy colors
- Keep motions understated and purposeful
- Make compliance content clean, searchable, and respectable

### Don'ts

- Do not overload the homepage with scrolling marquees or blinking notices
- Do not use too many competing bright colors
- Do not hide admissions actions under multiple layers
- Do not use stock children images as the primary visual identity
- Do not let compliance pages look broken or purely dumped from spreadsheets
- Do not create desktop-only layouts that collapse badly on phones

---

## 12. BONUS: DEMO PITCH STRATEGY

### How to Present This Website to the School

Frame the presentation around outcomes, not aesthetics alone.

Recommended flow:

1. Start with the school's current business challenge
2. Show how parents actually evaluate schools online
3. Present the homepage as a guided admissions journey
4. Show transparency and CBSE compliance as trust features, not just obligations
5. Explain the staff-friendly CMS and admin workflow
6. End with measurable outcomes: more enquiries, fewer repeated phone questions, stronger brand perception

### Key Selling Points

- Designed specifically for parent decision-making behavior
- Mobile-first experience for the way families actually browse
- Admissions-focused CTA strategy
- premium modern visual identity
- structured CMS for easy updates
- compliance-ready disclosure architecture
- scalable for future modules like ERP integration or parent portal

### Before vs After Comparison Strategy

#### Before

- outdated look
- weak first impression
- cluttered information
- unclear admissions path
- low trust due to poor transparency
- hard to update

#### After

- premium digital-first brand presence
- clear action path from landing to enquiry
- trust-first storytelling with proof
- better visibility for academics and facilities
- strong mobile usability
- structured compliance and governance presentation
- scalable content and workflow system

### Demo Tips

- Lead with the homepage and admissions page first
- Show mobile screens early, because decision-makers often open links on phones
- Demonstrate how easy it is to update events, gallery, and disclosures
- Use a real parent scenario: "I am looking for Grade 3 admission, what do I see and what do I do next?"
- Show how every major page ends in a clear next step

---

## Implementation Priorities

### Phase 1: Must Launch

- Home
- About
- Academics
- Admissions
- Facilities
- Student Life
- Gallery
- Contact
- CBSE Compliance
- Admin content management
- enquiry and contact forms
- analytics

### Phase 2: High-Value Enhancements

- Visit scheduling workflow
- lead scoring dashboard
- advanced event filters
- SEO content expansion
- WhatsApp integration

### Phase 3: Future Integrations

- Parent portal / ERP integration
- Notice dashboard personalization
- Notification automation
- Application tracking

---

## Recommended Content Governance

### Content Owners

- Principal / leadership office: final approval for About, compliance, key announcements
- Admissions team: enquiry workflow, fee and admissions updates
- Marketing / admin staff: homepage banners, events, gallery, testimonials
- Compliance officer / designated admin: certificates, staff data, academic calendar, SMC / PTA, results

### Suggested Update Frequency

- Homepage hero and announcement strip: as needed
- Events: weekly or monthly
- Gallery: after each major event
- Testimonials: quarterly
- academics content: annual review
- fee and admissions data: each admissions cycle
- compliance documents: immediately on update / renewal

---

## CBSE Compliance Notes for Implementation

The CBSE Compliance section should not be treated as a single PDF dump. It should be a structured, accessible disclosure module with downloadable evidence. Based on official CBSE references reviewed for this document, the website architecture should explicitly support:

- Mandatory Public Disclosure visible from a prominent location
- General school information
- Affiliation and registration documents
- safety certificates and sanitation / water documents
- fee structure
- annual academic calendar
- SMC and PTA lists
- last three-year board results where applicable
- teaching staff details and qualifications
- special educator and counselor / wellness teacher details
- infrastructure metrics including classrooms, labs, library, toilets, and CWSN toilets

Where regulations evolve, the school should validate the live disclosure checklist against current CBSE notices before launch and at each annual update cycle.

---

## Official References Reviewed

- CBSE Affiliation Bye-Laws portal: https://www.cbse.gov.in/cbsenew/aff-bye-laws.html
- CBSE Circular No. 03/2021, Appendix IX amendment and Mandatory Public Disclosure format: https://saras.cbse.gov.in/SARAS/Circulars/Circular3.pdf
- CBSE Circular No. 09/2021, prominent home-page Mandatory Public Disclosure reminder: https://www.cbse.gov.in/cbsenew/documents/Circular_Merged_01_08012025.pdf
- CBSE SARAS Circulars page showing current 2026 circular list: https://saras.cbse.gov.in/SARAS/Home/Circulars
- CBSE 2026 reminder with revised Appendix IX teacher-detail fields: https://saras.cbse.gov.in/SARAS/Circulars/Circular01_2026639038229508601060.pdf
