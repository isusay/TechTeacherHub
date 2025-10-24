# Design Guidelines: Electronics Expert Personal Landing Page

## Design Approach

**Reference-Based Approach** drawing inspiration from Linear's clean tech aesthetic, Stripe's professional restraint, and Apple's minimalist focus, adapted for an electronics/robotics expert's personal brand. The design should feel modern, technical, and approachable—reflecting both teaching expertise and technical mastery.

## Core Design Elements

### Typography
- **Primary Font**: Inter or DM Sans (modern, technical, highly legible)
- **Accent Font**: JetBrains Mono or Roboto Mono for technical callouts/code snippets
- **Hierarchy**:
  - Hero Headline: 3xl to 6xl, font-weight-700
  - Section Headers: 2xl to 4xl, font-weight-600
  - Subheadings: xl to 2xl, font-weight-500
  - Body Text: base to lg, font-weight-400
  - Technical Labels: sm to base, font-weight-500, mono font

### Layout System
Primary spacing units: **2, 4, 6, 8, 12, 16, 20** (Tailwind scale)
- Section padding: py-16 to py-24 on desktop, py-12 on mobile
- Component spacing: gap-6 to gap-8 for grids
- Container: max-w-6xl for content sections, max-w-7xl for full-width sections
- Consistent margin-bottom between sections: mb-12 to mb-16

### Component Library

**Hero Section** (80vh height):
- Large background image: electronics workspace/circuit boards/robotics lab (subtle overlay for text contrast)
- Centered content with professional headshot (circular, 120-150px)
- Name and title prominently displayed
- One-line value proposition about electronics expertise
- CTA buttons with backdrop blur when over image
- Subtle tech-inspired decorative elements (circuit line patterns, minimal)

**Expertise Grid** (4-column on desktop, 2 on tablet, 1 on mobile):
- Four prominent cards for: Microcontrollers, IoT, PLC, Robotics
- Each card includes: large icon, title, 2-3 sentence description, key technologies list
- Icons from Heroicons or Font Awesome (microchip, wifi, cog, robot)
- Cards with subtle border, generous padding (p-6 to p-8)

**About Section** (2-column layout):
- Left: Extended bio highlighting teaching experience and technical journey
- Right: Professional image of teaching/working with electronics
- Emphasize both educator and technical expert identity

**Skills & Technologies Display**:
- Grid layout showcasing technical competencies
- Categories: Programming (Arduino, Python, C++), Platforms (ESP32, Raspberry Pi), Tools (Multimeter, Oscilloscope, PLC Software)
- Badge-style tags with icons where applicable

**Portfolio/Projects Showcase**:
- Masonry or 3-column grid layout
- Project cards with images of completed work (robots, IoT devices, PLC setups)
- Each card: project image, title, brief description, technologies used
- Hover states revealing more details

**Contact Section**:
- Centered layout with multiple contact methods
- Email, LinkedIn, GitHub, YouTube (if applicable)
- Contact form (Name, Email, Message fields) with professional styling
- Office hours or availability information

**Navigation**:
- Sticky header with transparent background, blur backdrop on scroll
- Logo/name left, navigation links right
- Smooth scroll anchors to sections
- Mobile: Hamburger menu

### Images

**Hero Section**:
- Large, high-quality image: electronics workbench with components, circuit boards, or robotics lab setting
- Professional, well-lit, emphasizing technical environment
- Aspect ratio: 16:9 or wider, covering full hero area
- Subtle dark gradient overlay (opacity 40-50%) for text legibility

**About Section**:
- Professional photo: teaching environment or working with electronics
- Authentic, approachable but professional

**Portfolio Cards**:
- Multiple project images showcasing completed work
- Electronics projects, robots, IoT devices, PLC control panels
- Minimum 6-8 project cards
- High resolution, well-documented setups

**Accent Images**:
- Subtle circuit board patterns as background textures (low opacity)
- Icons representing different expertise areas

### Animations
Minimal and purposeful:
- Smooth scroll behavior between sections
- Subtle fade-in on scroll for expertise cards (stagger effect)
- Gentle hover scale on portfolio project cards (scale-105)
- Navigation blur backdrop on scroll
- NO excessive parallax or distracting motion

### Accessibility
- Semantic HTML throughout (header, nav, main, section, footer)
- Proper heading hierarchy (h1 → h2 → h3)
- Alt text for all images
- Focus states for interactive elements (ring-2 ring-offset-2)
- Sufficient contrast ratios for all text
- Form labels properly associated with inputs

## Page Structure

1. **Sticky Navigation** with transparent-to-solid transition
2. **Hero Section** (80vh) with image background
3. **Expertise Grid** (4 specialization cards)
4. **About Me** (2-column with image)
5. **Skills & Technologies** (categorized badge display)
6. **Portfolio/Projects** (masonry/grid showcase)
7. **Contact** (form + contact methods)
8. **Footer** (social links, copyright, quick navigation)

**Critical**: This is a complete, feature-rich landing page with 7-8 distinct sections. Each section should feel substantial and purposeful, creating a comprehensive professional presence that balances technical expertise with approachability.