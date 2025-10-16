# Design Guidelines: 반려동물 찾기 서비스

## Design Approach: College Student Aesthetic (20대 초반 감성)

This service targets early 20s college students with an emotional mission (finding lost pets), requiring a friendly, approachable, and empathetic design that feels familiar and trustworthy.

### Reference Inspiration
- **Karrot (당근마켓)**: Community warmth, approachable UI, friendly illustrations
- **Toss**: Playful yet functional, rounded corners, soft color palette
- **Instagram**: Clean, image-focused, mobile-first experience

## Core Design Principles
1. **Empathy First**: Design conveys care and understanding for lost pet situations
2. **Mobile-Native**: College students primarily use mobile devices
3. **Approachable Warmth**: Friendly without being unprofessional
4. **Clear Action Paths**: Easy navigation to report lost pets or learn more

---

## Color Palette

### Primary Colors (Light Mode)
- **Primary Brand**: 25 85% 60% (Warm coral/salmon - empathetic, caring)
- **Primary Dark**: 25 70% 45% (Deeper coral for contrast)
- **Background**: 0 0% 100% (Pure white)
- **Surface**: 30 15% 98% (Warm off-white for cards)

### Primary Colors (Dark Mode)
- **Primary Brand**: 25 75% 65% (Lighter coral for dark backgrounds)
- **Background**: 220 15% 12% (Deep blue-gray)
- **Surface**: 220 12% 16% (Elevated surfaces)

### Supporting Colors
- **Text Primary**: 220 20% 15% (light) / 0 0% 95% (dark)
- **Text Secondary**: 220 10% 45% (light) / 0 0% 65% (dark)
- **Success**: 145 65% 50% (Pet found celebrations)
- **Border**: 220 10% 88% (light) / 220 8% 25% (dark)

---

## Typography

### Font Families
- **Primary (Korean + Latin)**: "Pretendard Variable", -apple-system, sans-serif
- **Accent/Headings**: "Gmarket Sans", "Pretendard Variable", sans-serif

### Type Scale
- **Hero Heading**: text-5xl md:text-6xl font-bold (48-60px)
- **Section Heading**: text-3xl md:text-4xl font-bold (30-36px)
- **Card Title**: text-xl font-semibold (20px)
- **Body Large**: text-lg (18px)
- **Body**: text-base (16px)
- **Caption**: text-sm (14px)

---

## Layout System

### Spacing Primitives
Use Tailwind units: **2, 4, 6, 8, 12, 16, 20, 24** for consistent rhythm
- Component padding: p-6 to p-8
- Section spacing: py-16 md:py-24
- Card gaps: gap-6 to gap-8
- Button padding: px-6 py-3

### Container Strategy
- Max-width: max-w-6xl for content sections
- Full-width: Hero and footer backgrounds
- Forms: max-w-2xl for optimal readability
- Admin tables: max-w-7xl for data density

### Responsive Breakpoints
- Mobile-first approach (base = mobile)
- Tablet: md: (768px)
- Desktop: lg: (1024px)

---

## Component Library

### Navigation
- **Sticky header** with blur backdrop (backdrop-blur-lg bg-white/90)
- Logo on left, navigation links center, CTA button right
- Mobile: Hamburger menu with slide-in drawer
- Height: h-16 md:h-20

### Hero Section
- **Large Hero Image**: Emotional photo of happy pet owner reunited with pet (or cute pets)
- Image treatment: Subtle gradient overlay for text readability
- Layout: Centered text over image OR split with image right, content left
- Height: 85vh on desktop, auto on mobile
- CTA: Primary button + secondary "Learn More" link

### Pet Report Form
- **Card-based design** with rounded-2xl borders
- Soft shadow: shadow-lg
- Form fields with floating labels
- Input style: Rounded (rounded-lg), soft borders, focus ring in primary color
- Submit button: Full-width on mobile, auto on desktop
- Form sections: Personal info, Pet details, Location

### Educational Section (Why Use This Service)
- **Illustration-driven** OR photo-grid approach
- 3-column grid on desktop → 1 column on mobile
- Each benefit card with:
  - Icon or small illustration at top
  - Bold headline
  - 2-3 sentence description
  - Soft background (bg-primary/5)

### Advertiser Section (Footer Area)
- **Distinct visual separation** from main content
- Light background change (bg-gray-50 in light mode)
- Two-column layout: Information left, form right
- Compact form with minimal fields
- CTA: "광고 신청하기" button

### Admin Dashboard
- **Clean data table** design
- Tabs for switching between "반려동물 신청" and "광고 신청"
- Table with alternating row colors
- Action buttons: View, Contact (icons + text)
- Responsive: Card-based view on mobile, table on desktop
- Search and filter controls at top

### Buttons
- **Primary**: bg-primary text-white, rounded-lg, px-6 py-3
- **Secondary**: border-2 border-primary text-primary, rounded-lg
- **On images**: Blur background (backdrop-blur-md bg-white/20), white text
- Hover states: Scale slightly (hover:scale-105) + brightness change
- No custom hover for blur buttons - default states handle it

---

## Images

### Hero Image
- **Placement**: Top of landing page, full-width
- **Content**: Emotional reunion moment - owner hugging their found pet, or cute lost pet looking hopeful
- **Style**: High-quality, warm color grading, soft focus on background
- **Overlay**: Linear gradient from transparent to slight dark overlay at bottom for text

### Section Supporting Images
- **Educational cards**: Simple illustrations or icons (paw prints, location pins, hearts)
- **Testimonial area** (if added): Small circular pet photos
- **Advertiser section**: Abstract shape graphics or simple pet silhouettes

---

## Interaction & Motion

### Minimal Animation Strategy
- **Hover effects**: Subtle scale (1.02-1.05) on cards and buttons
- **Form feedback**: Smooth color transitions on input focus
- **Page transitions**: Simple fade-ins for content
- **Scroll reveals**: Gentle fade-up for sections (only if performance allows)
- **No**: Complex parallax, constant animations, or distracting effects

### Microinteractions
- Form validation: Inline gentle shake on error
- Success states: Checkmark with subtle pulse
- Loading states: Simple spinner with primary color

---

## Accessibility & Polish

### Dark Mode
- Consistent implementation across all components
- Form inputs: Darker backgrounds (bg-gray-800) with lighter text
- Maintain color contrast ratios (4.5:1 minimum)

### Mobile Optimization
- Touch targets: Minimum 44x44px
- Form inputs: Large enough for easy typing (h-12)
- Spacing: Generous padding for thumb-friendly interactions
- Stack all multi-column layouts to single column

### Trust Elements
- Subtle badge/indicator: "지금까지 000마리의 반려동물을 찾았어요" (stats)
- Simple iconography for credibility
- Clear privacy assurance near forms

---

## Page Structure

### Landing Page Flow
1. **Hero** - Emotional image + headline + primary CTA
2. **Quick Stats** - Success numbers bar (반려동물 찾기 성공률 등)
3. **Pet Report Form** - Prominent, easy access
4. **Why Use This Service** - 3-4 benefit cards, college student tone
5. **How It Works** - Simple 3-step process
6. **Advertiser Section** - Separate visual treatment, form at bottom
7. **Footer** - Minimal info, social links

### Admin Dashboard
- **Simple login** - Centered card with logo
- **Dashboard layout**: Sidebar navigation (or top tabs on mobile) + main content area
- **Data tables**: Clean, scannable, with clear CTAs

This design creates a warm, trustworthy, and mobile-friendly experience that resonates with college students while serving the emotional and practical needs of finding lost pets.