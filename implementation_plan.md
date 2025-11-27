# DataLink Website Implementation Plan

## Project Overview
Create a modern, corporate website for DataLink using Next.js 14. The site will be high-performance, SEO-friendly, and visually premium, utilizing Tailwind CSS, shadcn/ui, and Framer Motion.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **UI Library**: shadcn/ui (for accessible, customizable components)
- **Animations**: Framer Motion
- **Smooth Scroll**: Lenis (@studio-freight/react-lenis)
- **Icons**: Lucide React
- **Language**: TypeScript

## Design System

### Design Direction: Proposal B (Future Tech)
- **Theme**: Dark/Hybrid (Deep Navy Backgrounds).
- **Accents**: Neon Cyan (#00E5FF) & Electric Blue (#0D6EFD).
- **Vibe**: Modern, Digital, High-Tech.
- **Key Features**: Glassmorphism, Gradients, Smooth Scroll (Lenis).

### Color Palette
- **Primary**:
    - `Deep Navy`: #0A2342 (Backgrounds)
    - `White`: #FFFFFF (Headings)
    - `Black`: #000000
- **Secondary**:
    - `Electric Blue`: #0D6EFD (Buttons/Links)
    - `Neon Cyan`: #00E5FF (Glows/Accents)
    - `Steel Grey`: #1F2933 (Secondary Backgrounds)
    - `Light Grey`: #F5F6F7 (Text)

### Typography
- **Font**: Inter (or similar modern sans-serif via `next/font`)

## Phase 1: Project Setup
- [ ] Initialize Next.js app: `npx create-next-app@latest . --typescript --tailwind --eslint`
- [ ] Initialize shadcn/ui: `npx shadcn-ui@latest init`
- [ ] Install dependencies: `framer-motion`, `lucide-react`, `@studio-freight/react-lenis`, `next-themes`
- [ ] Configure `tailwind.config.ts` with the provided color palette.
- [ ] Add shadcn components: `button`, `card`, `input`, `textarea`, `sheet` (for mobile menu), `navigation-menu`.

## Phase 2: Core Components
- [ ] **Layout**: `app/layout.tsx` with `Navbar`, `Footer`, `Lenis`, and `ThemeProvider`.
- [ ] **Theme Toggle**: Switch between Light (Corporate) and Dark (Future Tech) modes.
- [ ] **Navbar**: Sticky, glassmorphism effect, responsive mobile drawer.
- [ ] **Footer**: 4-column layout with quick links and contact info.
- [ ] **UI Elements**:
    - `Section`: Wrapper with consistent padding.
    - `Heading`: Reusable typography components.
    - `GradientText`: For emphasis.

## Phase 3: Page Implementation

### 1. Home Page (`app/page.tsx`)
- **Hero**: Full-height or large section, deep blue background, gradient accents, 3 primary CTAs.
- **Services Preview**: Grid of 5 cards using `Card` component with hover effects.
- **Why DataLink**: Feature grid with icons.
- **Collaboration**: EPI-USE USA highlight section.
- **CTA**: "Let’s Build Your SAP & Digital Future".

### 2. About Us (`app/about/page.tsx`)
- **Story**: Text + Image layout.
- **Mission/Vision/Values**: 3-column grid with icons/cards.
- **Global Delivery**: Map or graphic representation.

### 3. Services (`app/services/page.tsx`)
- **Structure**: Vertical layout with anchor links or a sidebar for navigation.
- **Sections**:
    - SAP Consulting
    - SuccessFactors
    - SAP Support
    - IT Engineering
    - Project Management
- **Detail**: Rich text with bullet points as per brief.

### 4. Contact (`app/contact/page.tsx`)
- **Grid**: 2 columns (Form vs Info).
- **Form**: Name, Email, Phone, Service Interest, Message.
- **Info**: Address, Email, Phone.

## Phase 4: Polish & Animations
- [ ] **Framer Motion**:
    - Staggered entrance for lists/grids.
    - Fade-in up for sections on scroll.
    - Hover scale for cards.
- [ ] **SEO**: Metadata export in `layout.tsx` and individual pages.

## Verification Plan
### Automated Tests
- Build verification: `npm run build`
- Lint check: `npm run lint`

### Manual Verification
- Responsive check on Mobile (375px), Tablet (768px), Desktop (1440px).
- Navigation flow check.
- Form submission UI check (console log for now).
