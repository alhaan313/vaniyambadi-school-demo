# Homepage Wireframe Specification

Project: Wisdom Park International School style redesign  
Page: Home  
Mode: Mobile-first, admissions-first  
Source system: [cbse-school-website-product-technical-documentation.md](d:\Projects\vaniyamnadi-school-demo website\docs\cbse-school-website-product-technical-documentation.md)  
Skill basis: [ui-ux-pro-max](C:\Users\VC\.codex\skills\ui-ux-pro-max\SKILL.md)

## 1. Objective

The homepage is the primary conversion page for first-time visitors. It must:

- establish trust in the first viewport
- communicate academic and campus quality within 2-3 scrolls
- provide multiple low-friction enquiry paths
- support mobile users without hiding critical information behind desktop-only patterns
- surface CBSE compliance as a trust layer, not an afterthought

Primary conversion:

- Admission enquiry submission

Secondary conversions:

- Campus visit request
- direct call to admissions
- WhatsApp click

## 2. UX Strategy

### Decision Sequence

The page is designed to answer parent questions in this order:

1. Is this school credible?
2. Is it academically strong?
3. Is it safe and well-managed?
4. Will my child thrive here?
5. What is the next step?

### Skill-Driven Constraints

From `ui-ux-pro-max`, the homepage must satisfy these non-negotiables:

- text contrast minimum 4.5:1
- touch targets at least 44x44
- no primary interaction depends on hover
- no horizontal overflow on mobile
- below-the-fold media lazy-loaded
- animation uses transform/opacity only
- visible focus states on all interactive controls
- one consistent icon family only

## 3. Section Order

1. Utility bar + sticky header
2. Hero
3. Trust strip
4. Proof stats
5. Programs overview
6. Why parents choose us
7. Facilities preview
8. Student life preview
9. Testimonials
10. Events and announcements
11. Principal assurance
12. Compliance teaser
13. Final CTA
14. Footer

## 4. Breakpoint Model

### Mobile

- Width target: 360-767px
- Layout: single column
- Navigation: compact sticky top bar + slide-over menu
- CTA persistence: bottom floating actions for `Call`, `WhatsApp`, `Enquire`

### Tablet

- Width target: 768-1023px
- Layout: mostly single column with selective 2-column sections
- Navigation: full top bar, condensed menu items if needed
- CTA persistence: sticky header CTA only

### Desktop

- Width target: 1024px and above
- Layout: 12-column grid with alternating asymmetry
- Navigation: utility bar + main nav + visible admissions CTA
- CTA persistence: sticky header CTA

## 5. Global Layout Rules

- Max content width: 1280px
- Container padding: 16px mobile, 24px tablet, 32px desktop
- Section spacing: 56px mobile, 72px tablet, 88px desktop
- Card radius: 18px standard, 24px feature cards
- Grid gap: 16px mobile, 24px desktop
- Sticky header height budget: 64px mobile, 88-104px desktop including utility bar

## 6. Wireframe Structure

### Section 01: Utility Bar + Sticky Header

#### Goal

Provide immediate contact options and persistent admissions access.

#### Desktop Layout

- Row 1: utility bar with phone, email, timings, and quick links
- Row 2: logo on left, nav center, `Enquire Now` button on right

#### Mobile Layout

- Single sticky bar
- Left: logo
- Right: `Enquire` button and menu trigger

#### Components

- `TopUtilityBar`
- `Navbar`
- `HeaderCTAButton`
- `MobileDrawer`

#### Content Slots

- school logo
- admissions phone number
- main email
- school timing
- nav links
- primary CTA

#### Interaction

- header compresses on downward scroll
- CTA remains visible
- active page state clear in nav
- mobile drawer slides from right, not full-screen takeover

#### Acceptance Rules

- all header actions keyboard accessible
- menu button has aria-label
- sticky state must not cover hero copy anchor targets

### Section 02: Hero

#### Goal

Create an immediate premium impression and drive first-click conversion.

#### Mobile Wireframe

```text
[Admissions Open Chip]
[H1: Core value proposition]
[Supporting paragraph]
[Primary CTA: Enquire Now]
[Secondary CTA: Book Visit]
[Trust chips x 3-4]
[Hero image / montage]
```

#### Desktop Wireframe

```text
|-------------------12-column grid-------------------|
| Left 5 cols                     | Right 7 cols     |
| Admissions chip                 | Image collage    |
| H1                              | / video frame    |
| Body copy                       | with quality     |
| Primary CTA + Secondary CTA     | campus imagery   |
| Trust chips                     |                  |
|----------------------------------------------------|
```

#### Content Slots

- eyebrow: `Admissions Open 2026-27`
- headline
- 1 supporting paragraph
- primary CTA label
- secondary CTA label
- 3 to 4 proof chips
- hero media asset

#### Recommended Copy Shape

- Headline length: 8-12 words
- Supporting copy: 22-36 words
- Chips: 2-4 words each

#### Components

- `HeroSection`
- `PrimaryButton`
- `SecondaryButton`
- `TrustChip`
- `HeroMediaPanel`

#### Interaction

- copy fades in on load
- chips stagger in with 40-60ms delay
- hero image has minimal parallax on desktop only
- no autoplay audio

#### Conversion Logic

- first CTA for high-intent users
- second CTA for users needing lower-commitment action
- trust chips reduce immediate bounce

### Section 03: Trust Strip

#### Goal

Reduce doubt before the user commits to a deeper scroll.

#### Layout

- 4 cards desktop
- 2x2 grid tablet
- horizontal snap carousel or 2-column stack mobile

#### Content Slots

- CBSE affiliation / curriculum signal
- experienced faculty
- campus safety
- transport or parent communication

#### Components

- `TrustCard`
- `IconBadge`

#### Interaction

- slight elevation on hover desktop
- no carousel auto-scroll

### Section 04: Proof Stats

#### Goal

Convert brand claims into measurable proof.

#### Layout

- 4 metric cards in one row desktop
- 2x2 tablet
- stacked cards mobile

#### Content Slots

- student-teacher ratio
- labs / classrooms
- library resources
- board / achievement metric

#### Components

- `StatCard`
- optional `Counter`

#### Interaction

- counters animate once on entry
- number uses tabular figures

### Section 05: Programs Overview

#### Goal

Help parents self-segment by child age / class level.

#### Layout

- 4 program cards desktop
- 2-column grid tablet
- horizontal card rail mobile

#### Card Content

- program name
- class or age band
- short promise
- 2 learning highlights
- CTA

#### Components

- `ProgramCard`

#### Interaction

- whole card clickable
- hover adds border/emphasis, not heavy lift
- mobile cards must snap cleanly with visible next-card hint

### Section 06: Why Parents Choose Us

#### Goal

State the core differentiators in plain language.

#### Layout

- desktop: text block left, 2x2 feature cards right
- mobile: intro text followed by stacked feature cards

#### Content Slots

- section headline
- short intro
- 4 differentiators

Suggested differentiators:

- academic rigor with care
- safe and supervised environment
- balanced co-curricular growth
- responsive school-parent communication

#### Components

- `FeatureCard`
- `SectionIntro`

#### Interaction

- cards reveal sequentially on scroll
- each card supports a short CTA or deep link if needed

### Section 07: Facilities Preview

#### Goal

Show the campus standard with visual proof.

#### Layout

- desktop: one large feature tile + 4 smaller tiles
- mobile: vertical stack with large thumb-first media cards

#### Content Slots

- smart classrooms
- labs
- library
- sports areas
- transport / safety

#### Components

- `FacilityCard`
- `MediaMosaic`

#### Interaction

- image zoom on hover desktop
- images lazy-load below the fold
- tap opens destination page, not modal by default

### Section 08: Student Life Preview

#### Goal

Add emotional appeal and student energy.

#### Layout

- editorial intro + image mosaic + achievement chips
- mobile prioritizes images and labels over long text

#### Content Slots

- clubs
- sports
- cultural events
- achievements

#### Components

- `MosaicCard`
- `AchievementChip`

#### Interaction

- subtle reveal
- no rapid slideshow

### Section 09: Testimonials

#### Goal

Provide parent-centered social proof.

#### Layout

- desktop: featured quote left, supporting slider or video right
- mobile: swipeable cards

#### Content Slots

- parent quote
- role/context
- optional student quote
- optional video thumbnail

#### Components

- `TestimonialCard`
- `QuoteSlider`
- `VideoCard`

#### Interaction

- manual swipe supported
- autoplay, if used, must pause on focus and hover

### Section 10: Events and Announcements

#### Goal

Show operational freshness and school activity.

#### Layout

- 3 event cards desktop
- stacked cards mobile

#### Content Slots

- date
- title
- short summary
- audience tag
- CTA

#### Components

- `EventCard`
- `SectionHeaderWithLink`

#### Interaction

- cards can filter by `Upcoming` and `Latest`
- do not use a blinking notice marquee

### Section 11: Principal Assurance

#### Goal

Humanize the institution before the final CTA.

#### Layout

- desktop: portrait + quote block
- mobile: portrait on top, quote below

#### Content Slots

- principal photo
- 60-90 word message
- signature line
- CTA to About page

#### Components

- `LeadershipMessageCard`

#### Interaction

- no carousel
- keep presentation static and credible

### Section 12: Compliance Teaser

#### Goal

Convert mandatory disclosure into a trust reinforcement block.

#### Layout

- compact card or split band near page end

#### Content Slots

- short line about transparency
- direct links to key compliance assets
- affiliation number / school code if appropriate

#### Components

- `ComplianceTeaserCard`
- `DocumentLinkList`

#### Interaction

- plain text links with file type / size labels when downloads are used

### Section 13: Final CTA

#### Goal

Capture users after they have consumed enough proof.

#### Layout

- desktop: split banner
- mobile: stacked CTA block

#### Content Slots

- action headline
- one-line support text
- primary CTA
- secondary CTA
- phone shortcut

#### Components

- `FinalCTABand`
- `InlineContactActions`

#### Interaction

- stronger contrast than surrounding sections
- no modal forced immediately on scroll

### Section 14: Footer

#### Goal

Close the page with full navigation, contact, and compliance access.

#### Components

- `Footer`
- `FooterNavColumn`
- `ContactList`

#### Required Content

- school logo/name
- quick links
- admissions links
- address
- phone
- email
- map link
- mandatory public disclosure link
- copyright and policy links

## 7. Content Priority by Device

### Mobile

Must appear before heavy media:

- value proposition
- enquiry CTA
- trust chips
- proof stats

May collapse or shorten:

- principal message
- event summaries
- long descriptive paragraphs

### Desktop

Can support richer visual storytelling, but the first 2 sections still must prioritize:

- headline clarity
- CTA visibility
- trust proof

## 8. Component Map

| Section | Component Set |
|---|---|
| Header | `TopUtilityBar`, `Navbar`, `MobileDrawer`, `HeaderCTAButton` |
| Hero | `HeroSection`, `HeroMediaPanel`, `TrustChip`, `PrimaryButton`, `SecondaryButton` |
| Trust | `TrustCard`, `IconBadge` |
| Stats | `StatCard`, `Counter` |
| Programs | `ProgramCard` |
| Why Choose Us | `FeatureCard`, `SectionIntro` |
| Facilities | `FacilityCard`, `MediaMosaic` |
| Student Life | `MosaicCard`, `AchievementChip` |
| Testimonials | `TestimonialCard`, `QuoteSlider`, `VideoCard` |
| Events | `EventCard`, `SectionHeaderWithLink` |
| Principal | `LeadershipMessageCard` |
| Compliance | `ComplianceTeaserCard`, `DocumentLinkList` |
| Final CTA | `FinalCTABand`, `InlineContactActions` |
| Footer | `Footer`, `FooterNavColumn`, `ContactList` |

## 9. Content Authoring Rules

- Headline copy must stay concrete and parent-facing.
- Avoid vague claims like `world-class` unless backed by proof nearby.
- Paragraphs should stay under 3 lines on mobile where possible.
- Every major section must include either proof, process, or action.
- Use authentic school photography, not generic stock images as hero-first assets.

## 10. Accessibility Acceptance Criteria

- Header, slider controls, and CTA buttons fully keyboard accessible
- all visible controls have visible focus indicators
- all icon-only buttons have accessible labels
- all images have meaningful alt text or empty alt when decorative
- hero text remains readable over media with compliant contrast
- carousels do not trap focus
- reduced-motion mode disables parallax, counters, and staggered non-essential motion

## 11. Performance Acceptance Criteria

- hero image optimized and sized for each breakpoint
- no video loaded until interacted with, unless a static poster is used
- below-the-fold sections lazy-load media
- layout reserves media dimensions to avoid CLS
- no animation on width, height, top, or left
- third-party embeds deferred

## 12. Analytics Events

Track at minimum:

- hero primary CTA click
- hero secondary CTA click
- header CTA click
- mobile floating CTA click
- program card click by grade band
- facility preview click
- testimonial interaction
- event card click
- final CTA click
- enquiry form start and submit

## 13. QA Checklist

- verified at 360px, 375px, 768px, 1024px, 1280px, and 1440px
- no horizontal scroll at any breakpoint
- touch targets all meet minimum size
- sticky header does not overlap anchored sections
- all section spacing follows defined rhythm
- tab order matches visual order
- buttons and links have distinct hover, focus, active, and disabled states
- all assets load without visible layout jump

## 14. Build Sequence Recommendation

1. Build header, hero, trust, and final CTA first.
2. Implement stat, program, and feature cards as reusable primitives.
3. Add facilities, student life, testimonials, and events.
4. Add compliance teaser and footer.
5. Run accessibility and mobile QA before animation polish.

## 15. Next Deliverables

This wireframe spec is sufficient to start:

- high-fidelity homepage design
- component library implementation
- Next.js homepage build

Recommended next artifact:

- a visual design brief with concrete palette tokens, type ramp, section references, and component states
