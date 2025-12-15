# NOR-TECH Car Parking Systems - Design Guidelines

## Design Approach
**Industrial Engineering Aesthetic** - Professional B2B website targeting real-estate developers, builders, and commercial property owners. Prioritize credibility, clarity, and conversion over creative expression.

## Color Palette
- **Primary Red**: Brand accent color for CTAs and highlights
- **Black**: Primary text and header backgrounds
- **White**: Main backgrounds and text on dark surfaces
- **Grey Tones**: Secondary elements, borders, cards (light grey #F5F5F5 to dark grey #333333)

**Usage**: Red for buttons and key highlights, black/white for high contrast, grey for sectioning and cards.

## Typography
- **Headings**: Bold, professional sans-serif (Inter or similar)
  - H1: text-4xl to text-6xl, font-bold
  - H2: text-3xl to text-4xl, font-semibold
  - H3: text-2xl, font-semibold
- **Body**: text-base to text-lg, regular weight
- **Engineering Precision**: Use clean hierarchies with generous line-height for readability

## Layout System
- **Spacing**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 (p-4, py-12, gap-8, etc.)
- **Container**: max-w-7xl for main content, max-w-6xl for focused sections
- **Grid**: Use grid-cols-1 md:grid-cols-2 lg:grid-cols-3 for solution cards
- **Vertical Rhythm**: py-16 to py-24 for section spacing (desktop), py-12 on mobile

## Component Library

### Navigation
- Sticky header with logo left, menu items center/right
- Clear hierarchy: Home, About, Solutions, Why NOR-Tech, Projects, Contact
- Mobile: Hamburger menu with slide-in drawer

### Hero Section
- **Layout**: Full-width with subtle industrial background pattern or gradient
- **Content**: Left-aligned or centered headline + subtext + dual CTAs
- **Trust Badges**: Below hero - "Est. 2015 | 100+ Projects | Mumbai-based"
- **Height**: 70-80vh, not forced 100vh

### Solution Cards (4 cards on homepage)
- Clean card design with icon/diagram placeholder at top
- System name as card title (text-xl font-semibold)
- 2-3 line description
- Hover: Subtle lift effect (shadow-lg)
- Grid: 2 columns on tablet, 4 on desktop, stack on mobile

### Parking Solutions Page (Core Page)
- Each system gets dedicated section with:
  - Left: Diagram/illustration placeholder (40% width)
  - Right: System name, bullet-point benefits, use cases (60% width)
- Alternating layout (left-right, right-left) for visual interest
- Clear section dividers with subtle grey backgrounds

### Why NOR-TECH Section
- Icon + text cards in 2-3 column grid
- Icons: Use Heroicons or similar (outline style)
- Each card: Icon, heading, 2-3 line description
- White cards on light grey background or vice versa

### Projects Section
- Grid of project cards (3-4 columns desktop, 2 tablet, 1 mobile)
- Each card: Image placeholder, project type label, location
- Header: "100+ Projects Completed in Mumbai"
- Simple, clean card design with subtle borders

### Contact Section
- **Two-column layout** (60-40 split):
  - Left: B2B enquiry form with all 9 fields
  - Right: Contact information (addresses, phone, email)
- Form styling: Clean inputs with borders, clear labels above fields
- Dropdown fields for Project Type and Parking System
- Primary CTA button: "Request a Quote" (red background, white text)

### Footer
- Three-column layout: Company info, Quick Links, Contact
- Social links (if applicable)
- Copyright and registered office address
- Dark background (black or dark grey), white text

## Images Strategy
- **Hero**: Use industrial/engineering-themed image or abstract geometric pattern (not stock photos of people)
- **Solution diagrams**: Technical illustrations showing parking system mechanisms
- **Project cards**: Real installation photos or clean placeholder boxes
- **About/Why sections**: Factory/manufacturing images or product close-ups
- No decorative images - every image serves informational purpose

## Buttons & CTAs
- Primary: Red background (#DC2626 or brand red), white text, px-8 py-3, rounded-md
- Secondary: White background, red border, red text
- Hover: Slight darkening, no elaborate transitions
- **On images**: Frosted glass effect background (backdrop-blur-sm bg-white/20)

## Key Constraints
- NO flashy animations (simple fades/slides only)
- NO lorem ipsum or fake content
- NO invented certifications or client logos
- Mobile-first responsive at all breakpoints
- Fast loading - optimize all assets
- Grid-based, engineering precision throughout

## Navigation Flow
Clear progression: Home → Solutions (explore products) → Why NOR-TECH (build trust) → Projects (social proof) → Contact (convert)