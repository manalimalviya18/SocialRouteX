# SocialRouteX Design Guidelines

## Design Approach

**Reference-Based Approach** drawing from modern SaaS leaders:
- **Linear**: Clean typography hierarchy, spatial breathing room, refined component styling
- **Notion**: Content-first presentation, excellent readability, structured information display
- **Stripe**: Professional trust signals, smooth interactions, clear conversion paths

**Core Principle**: Create an inspiring, professional experience that makes users feel confident about their social media growth journey. The design should feel modern, friendly, and empowering - not corporate or overwhelming.

## Typography System

**Font Stack**: 
- Primary: Inter (Google Fonts) - headings, UI elements, buttons
- Secondary: Source Sans Pro - body text, roadmap content for optimal readability

**Hierarchy**:
- Hero headline: text-6xl md:text-7xl, font-bold, tracking-tight
- Section headings: text-4xl md:text-5xl, font-bold
- Subsection titles: text-2xl md:text-3xl, font-semibold
- Body text: text-base md:text-lg, leading-relaxed
- Form labels: text-sm, font-medium, uppercase tracking-wide
- Roadmap section headers: text-3xl, font-bold with emoji prefix
- Roadmap body: text-base, leading-relaxed (prose formatting)

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 8, 12, 16, and 20 consistently
- Component padding: p-4 to p-8
- Section spacing: py-16 md:py-20 lg:py-24
- Container gaps: gap-8 md:gap-12 lg:gap-16
- Form field spacing: space-y-6

**Container Strategy**:
- Page wrapper: max-w-7xl mx-auto px-4 md:px-6
- Form container: max-w-3xl mx-auto
- Roadmap output: max-w-5xl mx-auto
- Prose content: max-w-prose

## Landing Page Structure

**Hero Section** (80vh minimum):
- Large hero image showing diverse creators/entrepreneurs celebrating success or working on social media
- Headline: "Your Complete Social Media Growth Roadmap in Minutes"
- Subheadline: "AI-powered strategy tailored to your business, audience, and goals"
- Primary CTA: "Create My Roadmap" (large, prominent)
- Trust indicators below CTA: "Join 10,000+ creators growing their brands" with small avatar stack

**Features Grid** (3 columns on desktop, 1 on mobile):
- 6 feature cards with icons from Heroicons
- Each card: icon + bold title + 2-line description
- Features: "10-Section Roadmap", "Platform-Specific Strategy", "Daily Action Plans", "Monetization Tactics", "Growth Metrics", "AI-Powered Insights"

**How It Works** (3-step process):
- Horizontal timeline with numbered steps
- Step 1: "Share Your Details" - Step 2: "AI Generates Strategy" - Step 3: "Execute & Grow"
- Each step has supporting text and visual icon

**Social Proof Section**:
- 2-column testimonial cards with creator photos, quotes, and results
- Include specific metrics: "Grew from 500 to 10K followers in 60 days"

**Pricing/CTA Section**:
- Centered headline: "Ready to Transform Your Social Media Presence?"
- Large CTA button
- Feature bullets below: "Complete 10-section roadmap", "Platform strategies", "Export as PDF"

**Footer**:
- Quick links, social media icons, newsletter signup
- Trust badge: "Powered by Advanced AI"

## Form Experience

**Multi-Step Wizard** (not all-at-once):
- Progress indicator at top (1/3, 2/3, 3/3)
- Step 1: Business Basics (name, product, audience)
- Step 2: Goals & Resources (platforms, budget, time)
- Step 3: Brand Details (voice, content strength, stage)

**Form Components**:
- Text inputs with floating labels
- Multi-select buttons for platforms (visual pill buttons, not checkboxes)
- Range slider for budget (Low/Medium/High with visual indicators)
- Radio button groups styled as cards for brand voice selection
- Large "Generate My Roadmap" button at final step

**Validation**: Inline validation with helpful micro-copy below fields

## Roadmap Display

**Layout**:
- Sticky sidebar navigation (desktop) listing all 10 sections with icons
- Main content area with full Markdown rendering
- Section anchors for smooth scrolling
- Each section has emoji prefix, bold heading, and rich content

**Markdown Styling** (prose formatting):
- Headers with generous spacing (mt-12 mb-6)
- Bulleted lists with comfortable line-height
- Blockquotes for key insights with left border accent
- Code blocks for tools/resources
- Tables for metrics and checklists

**Export Options** (fixed at top-right):
- "Download PDF" button
- "Copy Markdown" button
- "Share Link" button

## Component Library

**Buttons**:
- Primary: Large, rounded-lg, font-semibold, px-8 py-4
- Secondary: Outlined variant with hover state
- Icon buttons: Circular, p-3 for export actions

**Cards**:
- Elevated with subtle shadow (shadow-lg)
- Rounded-xl corners
- Padding: p-6 md:p-8
- Hover: Subtle lift transform (hover:-translate-y-1 transition-transform)

**Form Controls**:
- Input fields: Rounded-lg, px-4 py-3, focus ring
- Select dropdowns: Custom styled with chevron icon
- Multi-select pills: Rounded-full, px-4 py-2, active state indicator

**Navigation**:
- Top navbar: Fixed, backdrop-blur, with logo left and CTA right
- Mobile: Hamburger menu icon (Heroicons)

**Badges & Tags**:
- Platform badges in form: Rounded-full, px-3 py-1, with platform icon
- Section tags in roadmap: Inline, rounded, small text

**Loading States**:
- Skeleton screens for form navigation
- Animated spinner during AI generation with progress message
- Smooth fade-in for roadmap sections

**Icons**: Heroicons (outline style) via CDN for all UI icons

## Images

**Hero Image**: Full-width background image showing diverse group of creators/entrepreneurs at work - energetic, authentic, bright environment. People should look engaged with phones/laptops working on social media content. Image should convey success, collaboration, and modern workspace energy.

**Feature Section**: Consider icon illustrations or small supporting images for each feature card (optional based on icon strength)

**Testimonial Section**: Real headshots of 4-6 diverse creators (circular crops, consistent sizing)

## Accessibility

- All form inputs have associated labels
- Focus states visible on all interactive elements
- Keyboard navigation fully supported through form wizard
- Alt text on all images
- ARIA labels on icon-only buttons
- Sufficient contrast ratios throughout
- Roadmap sections have proper heading hierarchy (h1 → h6)

## Responsive Behavior

**Mobile** (< 768px):
- Single column layouts throughout
- Stack form fields vertically
- Hide sidebar navigation, use accordion for roadmap sections
- Touch-friendly button sizes (min 44px)
- Simplified hero with reduced text size

**Tablet** (768px - 1024px):
- 2-column feature grid
- Maintain form wizard layout
- Show sidebar navigation

**Desktop** (> 1024px):
- Full 3-column grids
- Sticky sidebar for roadmap
- Generous whitespace and breathing room

This design creates a modern, trustworthy SaaS experience that guides users from landing to generated roadmap with confidence and clarity. The visual language balances professionalism with friendly approachability - perfect for the social media growth niche.